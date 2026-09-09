// Demonstration data for the screenshots on this site, for a local box only.
//
// Everything in it is invented: the restaurant, the staff, the phone numbers, the
// taxpayer identifiers. Nothing here may be pointed at a real box or at the cloud —
// it deletes and rewrites the restaurant, its users, its tables and its whole menu.
//
// The password hash is for the throwaway owner/cashier/waiter accounts these
// screenshots are taken with, and the password is in scripts/shots/README.md. It is
// injected by run.sh rather than written here, so this file carries no credential
// even for a local database.
const RID = '6a8af0ce28dd57328075160d';
const rid = ObjectId(RID);
const OWNER_HASH = '__PASSWORD_HASH__';

db = db.getSiblingDB('easymaz');

db.restaurants.deleteOne({ _id: rid });
db.restaurants.insertOne({
  _id: rid,
  name: 'Enkoy Café',
  address: 'Kazanchis, Addis Ababa',
  restaurantStatus: 'ONLINE',
  application: 'APPROVED',
  deploymentMode: 'MINIPC',
  businessLicenseNumber: 'BL/AA/2019/00412',
  tin: '0012345678',
  vatRegistrationNumber: 'ETH0098765',
  country: 'ETHIOPIA',
  city: 'ADDIS_ABABA',
  boxCode: 'demo-box',
  settings: {
    currency: 'ETB',
    vatPercentage: NumberDecimal('15'),
    serviceChargePercentage: NumberDecimal('0'),
    language: 'EN',
    totalTable: 12,
    paymentMethod: ['CASH', 'CHAPA'],
    fsNumber: 'FS04121',
    mrcNumber: 'MRC882401',
    paymentTakenBy: 'CASHIER',
  },
});

// Owner, plus the staff whose names appear on the order and on the receipt.
const owner = ObjectId();
const cashier = ObjectId();
const waiter = ObjectId();
db.users.deleteMany({ restaurantIds: RID });
db.users.insertMany([
  { _id: owner, firstName: 'Selam', lastName: 'Bekele', email: 'owner@demo.easymaz.test',
    phoneNumber: '251911000001', password: OWNER_HASH, active: true, deactivated: false,
    mustChangePassword: false, twoFactorEnabled: false, roles: ['OWNER'],
    restaurantIds: [RID], hasActiveSubscription: true },
  { _id: cashier, firstName: 'Abebe', lastName: 'Tesfaye', email: 'cashier@demo.easymaz.test',
    phoneNumber: '251911000002', password: OWNER_HASH, active: true, deactivated: false,
    mustChangePassword: false, twoFactorEnabled: false, roles: ['CASHIER'],
    restaurantIds: [RID], hasActiveSubscription: true },
  { _id: waiter, firstName: 'Hanna', lastName: 'Girma', email: 'waiter@demo.easymaz.test',
    phoneNumber: '251911000003', password: OWNER_HASH, active: true, deactivated: false,
    mustChangePassword: false, twoFactorEnabled: false, roles: ['WAITER'],
    restaurantIds: [RID], hasActiveSubscription: true },
]);

// The paid subscription. Without one the API refuses /in/order and /in/menu.
const plan = db.subscription_plans.findOne({ name: /professional/i })
  || db.subscription_plans.findOne({});
const sub = ObjectId();
db.user_subscriptions.deleteMany({ restaurantId: RID });
db.user_subscriptions.insertOne({
  _id: sub, restaurantId: RID, ownerUserId: owner.toHexString(),
  planId: plan ? plan._id.toHexString() : null,
  status: 'ACTIVE', paymentStatus: 'PAID', paymentMethod: 'CASH',
  startDate: new Date(Date.now() - 30 * 864e5),
  endDate: new Date(Date.now() + 335 * 864e5),
  cancelAtPeriodEnd: false,
});
db.users.updateOne({ _id: owner }, { $set: { currentSubscriptionId: sub.toHexString() } });

// The restaurant has to point back at its owner: the enriched-order lookup behind the
// receipt preview resolves the taxpayer through restaurant.userId, and a missing one is
// a 400 ("The given id must not be null") on every order card.
db.restaurants.updateOne({ _id: rid }, { $set: { userId: owner.toHexString() } });

// Twelve tables, all free. Table 7 is the one the screenshots use.
db.tables.deleteMany({ restaurantId: RID });
db.tables.insertMany(Array.from({ length: 12 }, (_, i) => ({
  restaurantId: RID, tableId: NumberLong(i + 1), status: 'AVAILABLE',
  capacity: i % 3 === 0 ? 2 : 4, seatsTaken: 0,
})));

// A bilingual menu, because the screenshots have to show both scripts.
db.categories.deleteMany({ restaurantId: RID });
db.menu_items.deleteMany({ restaurantId: RID });
const cats = [
  { key: 'food', name: 'Food', nameAm: 'ምግብ', station: 'kitchen' },
  { key: 'coffee', name: 'Coffee', nameAm: 'ቡና', station: 'bar' },
  { key: 'drinks', name: 'Drinks', nameAm: 'መጠጥ', station: 'bar' },
];
const items = {
  food: [
    ['Shiro Wet', 'ሽሮ ወጥ', 240, 'Chickpea stew, served with injera'],
    ['Doro Wet', 'ዶሮ ወጥ', 420, 'Chicken stew with berbere'],
    ['Kitfo', 'ክትፎ', 480, 'Minced beef with mitmita and ayib'],
    ['Beyaynetu', 'በያይነቱ', 260, 'A plate of the day’s fasting dishes'],
    ['Tibs', 'ጥብስ', 390, 'Pan-fried beef with rosemary'],
    ['Firfir', 'ፍርፍር', 190, 'Shredded injera in berbere sauce'],
  ],
  coffee: [
    ['Buna', 'ቡና', 60, 'Single macchiato-style Ethiopian coffee'],
    ['Macchiato', 'ማኪያቶ', 75, 'Espresso with steamed milk'],
    ['Jebena Buna', 'ጀበና ቡና', 140, 'Brewed in the jebena, for two'],
  ],
  drinks: [
    ['Ambo Water', 'አምቦ ውሃ', 45, 'Sparkling mineral water'],
    ['Avocado Juice', 'የአቮካዶ ጭማቂ', 130, 'Fresh, with lime'],
    ['Tej', 'ጠጅ', 160, 'Honey wine, by the berele'],
  ],
};
db.subcategories.deleteMany({ restaurantId: RID });
const subNames = { food: ['Main dishes', 'ዋና ምግቦች'], coffee: ['Hot', 'ትኩስ'], drinks: ['Cold', 'ቀዝቃዛ'] };
for (const c of cats) {
  const cid = ObjectId();
  const sid = ObjectId();
  const ids = [];
  for (const [name, nameAm, price, description] of items[c.key]) {
    const iid = ObjectId();
    ids.push(iid.toHexString());
    db.menu_items.insertOne({
      _id: iid, restaurantId: RID, categoryId: cid.toHexString(),
      subcategoryId: sid.toHexString(), name, nameAm, description,
      price: NumberDecimal(String(price)), available: true,
    });
  }
  db.subcategories.insertOne({
    _id: sid, restaurantId: RID, categoryId: cid.toHexString(),
    name: subNames[c.key][0], nameAm: subNames[c.key][1], menuItemIds: ids,
  });
  db.categories.insertOne({
    _id: cid, restaurantId: RID, name: c.name, nameAm: c.nameAm,
    station: c.station, subcategoryIds: [sid.toHexString()], menuItemIds: ids,
  });
}

print('restaurant: ' + RID);
print('owner 0911000001 / cashier 0911000002 / waiter 0911000003 (typed as 09..., stored 251...)');
print('tables: ' + db.tables.countDocuments({ restaurantId: RID }));
print('items: ' + db.menu_items.countDocuments({ restaurantId: RID }));
