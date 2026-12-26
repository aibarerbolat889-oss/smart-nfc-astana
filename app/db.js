import { FIREBASE_CONFIG } from "../js/config.js";
import { api, events, validId, astana } from "./core.js";
import { pageId } from "./media.js";
let db;
export const ref = (id, collection = "businesses") => {
  if (collection === "admins" ? !id || id.includes("/") : !validId(id))
    throw Error("id");
  return db.collection(collection).doc(id);
};
export const get = async (id, collection) =>
  (await ref(id, collection).get({ source: "server" })).data();
export const allClients = async () =>
  (await db.collection("businesses").get({ source: "server" })).docs.map(
    (doc) => {
      const { name, subtitle, sitePaused, statsEnabled, address } = doc.data();
      return { name, subtitle, id: doc.id, sitePaused, statsEnabled, address };
    },
  );
export async function init() {
  await Promise.all(
    ["app", "auth", "firestore"].map(
      (key) =>
        new Promise((resolve, reject) => {
          const tag = document.createElement("script");
          tag.async = false;
          tag.src =
            "https://www.gstatic.com/firebasejs/10.12.2/firebase-" +
            key +
            "-compat.js";
          tag.onload = resolve;
          tag.onerror = reject;
          document.head.append(tag);
        }),
    ),
  );
  if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
  db = firebase.firestore();
  await firebase.auth().setPersistence(firebase.auth.Auth.Persistence.NONE);
}
export async function signIn(email, password, id) {
  const { user } = await firebase
    .auth()
    .signInWithEmailAndPassword(email, password);
  try {
    if (id === null) {
      if (!(await get(user.uid, "admins"))) throw Error("role");
    } else if ((await get(id, "businessOwners"))?.uid !== user.uid)
      throw Error("role");
  } catch (e) {
    await signOut();
    throw e;
  }
}
export const signOut = () => firebase.auth().signOut();
export async function changePassword(old, next) {
  const user = firebase.auth().currentUser;
  await user.reauthenticateWithCredential(
    firebase.auth.EmailAuthProvider.credential(user.email, old),
  );
  await user.updatePassword(next);
}
const previous = (id) => ref(id, "previousProfiles");
const menuRefs = (p) =>
  Array.isArray(p?.menuImages) ? p.menuImages.filter(pageId) : [];
export async function save(id, profile, version, create = false, owner) {
  const business = ref(id),
    pages = business.collection("menuPages");
  const photos = [];
  const menuImages = profile.menuImages.map((image) => {
    if (pageId(image)) return image;
    const key = "menu-" + crypto.randomUUID().replaceAll("-", "");
    photos.push({ key, image });
    return key;
  });
  const data = {
    ...profile,
    menuImages,
    updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
  };
  // Keep subscription and suspension fields out of all profile and rollback writes.
  delete data.statsEnabled;
  delete data.sitePaused;
  await db.runTransaction(async (tx) => {
    const current = await tx.get(business),
      backup = await tx.get(previous(id));
    if (create) {
      if (
        current.exists ||
        backup.exists ||
        (await tx.get(ref(id, "businessOwners"))).exists
      )
        throw Error("exists");
      tx.set(business, { ...data, version: 1 });
    } else {
      if (!current.exists || (current.data().version || 0) !== version)
        throw Error("stale");
      tx.set(previous(id), current.data());
      tx.set(business, { ...data, version: version + 1 }, { merge: true });
      const keep = new Set([...menuImages, ...menuRefs(current.data())]);
      for (const old of menuRefs(backup.data()))
        if (!keep.has(old)) tx.delete(pages.doc(old));
      if (owner !== undefined) {
        const binding = ref(id, "businessOwners");
        if (owner) tx.set(binding, { uid: owner });
        else tx.delete(binding);
      }
    }
    for (const { key, image } of photos) tx.set(pages.doc(key), { image });
  });
  return menuImages;
}
export async function remove(id) {
  const business = ref(id);
  await db.runTransaction(async (tx) => {
    const current = await tx.get(business),
      backup = await tx.get(previous(id));
    if (!current.exists) throw Error("missing");
    for (const key of new Set([
      ...menuRefs(current.data()),
      ...menuRefs(backup.data()),
    ]))
      tx.delete(business.collection("menuPages").doc(key));
    tx.delete(business);
    tx.delete(ref(id, "businessOwners"));
    tx.set(previous(id), { retired: true });
  });
}
export async function totals(id, days, signal) {
  if (!validId(id)) throw Error("id");
  const token = await firebase.auth().currentUser.getIdToken();
  const from =
    astana(Date.now() - (days - 1) * 86400000).slice(0, 10) + "T00:00:00+05:00";
  return Promise.all(
    Object.keys(events()).map(async (key) => {
      const filter = {
        fieldFilter: {
          field: { fieldPath: key },
          op: "GREATER_THAN_OR_EQUAL",
          value: { timestampValue: from },
        },
      };
      const r = await fetch(
        api + "/businesses/" + id + ":runAggregationQuery",
        {
          method: "POST",
          signal,
          cache: "no-store",
          headers: {
            Authorization: "Bearer " + token,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            structuredAggregationQuery: {
              structuredQuery: {
                from: [{ collectionId: "metrics" }],
                where: filter,
              },
              aggregations: [{ alias: "total", count: {} }],
            },
          }),
        },
      );
      if (!r.ok) throw Error("stats");
      const n = Number(
        (await r.json()).find((x) => x.result)?.result.aggregateFields.total
          .integerValue,
      );
      if (!Number.isSafeInteger(n)) throw Error("stats");
      return [key, n];
    }),
  );
}
