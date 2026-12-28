// Everything the Our Products page says. To change a photo, replace the file with the same
// name in ./photos (about 1680 pixels wide, without printed text).
const files = import.meta.glob('./photos/*.webp', { eager: true, import: 'default' });
export const photo = (id) => files[`./photos/${id}.webp`];

/** In the order they arrive on the table. `color` is the panel beside the photo. */
export const products = [
	{
		id: 'binagol',
		title: 'Binagol',
		name: 'Binagol',
		localName: 'Talyan & Muscovado Delicacy',
		category: 'Delicacies',
		color: '#43541b',
		badge: 'Top Pasalubong',
		origin: 'Tanauan Native Kitchens',
		desc: 'A celebrated sweet delicacy of slow-cooked taro root, condensed milk, and luscious coconut caramel nestled in a polished coconut shell.',
		story:
			'Binagol is the sweet culinary soul of Leyte. Crafted from locally harvested talyan, a giant upland taro root, it hides a molten core of brown sugar caramel beneath a velvet layer of mashed taro and coconut cream. Bound with banana leaves and tied with natural twine in halved coconut shells (bagol), it remains the ultimate pasalubong of Tanauan.',
		notes: ['Velvety Taro', 'Coconut Caramel', 'Warm Vanilla Notes'],
		ingredients: [
			'Talyan Taro Root',
			'Pure Coconut Milk',
			'Muscovado Sugar',
			'Egg Yolks',
			'Condensed Milk'
		],
		facts: [
			['Flavor', 'Warm coconut caramel and toasted taro'],
			['Best enjoyed', 'Warm, with hot sikwate cacao'],
			['Packaging', 'Natural coconut shell and banana leaf'],
			['Roots', 'Ancestral Visayan recipe']
		]
	},
	{
		id: 'moron',
		title: 'Moron',
		name: 'Tsokolate Moron',
		localName: 'Moron de Tanauan',
		category: 'Delicacies',
		color: '#1d4029',
		badge: 'Signature Kakanin',
		origin: 'Tanauan Heritage Kitchens',
		desc: 'An exquisite marble swirl of dark native cacao and sweet glutinous rice dough, steamed in scalded banana leaves until silky.',
		story:
			'Moron represents the peak of Visayan kakanin confectionery. Two distinct doughs, one infused with pure native roasted cacao tablea and crushed peanuts, the other with rich coconut cream and sticky rice, are hand-rolled into a harmonious spiral, sealed in fresh banana leaves, and steamed for hours to achieve a chewy, melt-in-the-mouth texture.',
		notes: ['Single-Origin Cacao', 'Roasted Peanuts', 'Chewy Sticky Rice'],
		ingredients: [
			'Malagkit Sticky Rice',
			'Native Tablea Cacao',
			'Coconut Cream',
			'Roasted Peanuts',
			'Cane Sugar'
		]
	},
	{
		id: 'lechon',
		title: 'Lechon',
		name: 'Tanauan Crispy Lechon',
		localName: 'Lechon Baboy',
		category: 'Delicacies',
		color: '#8e1f14',
		badge: 'Fiesta Essential',
		origin: 'Tanauan Master Roasteries',
		desc: 'Whole roast suckling pig seasoned with mountain lemongrass, native garlic, and wild herbs, rotisserie-roasted over coconut embers until glass-crisp.',
		story:
			'In Tanauan, lechon is an art of patience and tradition. Stuffed generously with wild lemongrass (tanglad), local garlic cloves, whole peppercorns, and bay leaves, the pig is slow-roasted over glowing coconut charcoal for hours. The result is razor-thin, glass-crisp skin enclosing exceptionally tender and aromatic meat.',
		notes: ['Glass-Crisp Crackling', 'Lemongrass & Garlic Infused', 'Tender Juicy Meat'],
		ingredients: [
			'Native Reared Pork',
			'Mountain Lemongrass',
			'Tanauan Garlic',
			'Sea Salt',
			'Coconut Charcoal Smoke'
		]
	},
	{
		id: 'tablea',
		title: 'Tablea',
		name: 'Single-Origin Tablea',
		localName: 'Tablea / Sikwate Cacao',
		category: 'Delicacies',
		color: '#3d1c10',
		badge: 'Breakfast Essential',
		origin: 'Tanauan Agro-Forestry Farms',
		desc: 'Tablea is made from pure ground-up cacao beans with rich natural fat, heated with water into the traditional Filipino breakfast drink called Sikwate.',
		story:
			"Tablea is different from a hot chocolate mix because it contains more natural fat and is made from ground-up cacao beans, usually heated and combined with water to make a traditional Filipino chocolate drink called sikwate, which is basically a full-fat hot chocolate base, with your own choice of how much sugar and/or milk to add. The name may also come from the Spanish word tablear, meaning rolling and dividing, an allusion to the way in which the balls and/or tablets are formed. When a Filipino's chocolate craving hits, it's usually not for a bar of chocolate, but for a steaming cup of breakfast tablea. To make tablea, the beans are harvested, fermented, dried, roasted, peeled, and ground into a smooth cacao mass formed into balls or tablets while the purest chocolate is cacao mass plus sugar.",
		notes: ['Full-Fat Cacao Base', 'Natural Cocoa Butter', 'Steaming Breakfast Sikwate'],
		ingredients: ['100% Fermented Cacao Beans', 'Natural Cacao Mass', 'Raw Cane Sugar (Optional)']
	},
	{
		id: 'bamboo',
		title: 'Bamboo',
		name: 'Fine Bamboo Furniture & Wares',
		localName: 'Kawayan Furniture & Accessories',
		category: 'Crafts',
		color: '#dfa63a',
		darkText: true,
		badge: 'Artisanal Furniture',
		origin: 'Tanauan Bamboo Artisans',
		desc: 'Fine quality bamboo furniture, gazebos, living & dining room sets, beds, and home accessories skillfully handcrafted from natural bamboo.',
		story:
			"Welcome to the home of fine quality bamboo furniture, bamboo gazebos, bamboo living room sets, bamboo dining room sets, bamboo beds, and bamboo accessories. Bamboo, in a skillful work of art, with the beauty of its own forms and its warm character, the precious natural material bamboo is destined to fulfill the natural human desire at your very own home. There is nothing like bamboo to create the authentic atmosphere of the Pacific and the Orient. Get into the spirit of the places that gave birth to some of the world's classic bamboo furniture right here in Tanauan.",
		notes: ['Fine Bamboo Gazebos', 'Living & Dining Sets', 'Custom Beds & Accessories'],
		ingredients: ['Selected Mature Bamboo', 'Natural Rattan Binds', 'Weather-Resistant Seal']
	},
	{
		id: 'daba',
		title: 'Daba',
		name: 'Daba (Clay Pots & Jars)',
		localName: 'Daba (Waray-Waray Clay Pots)',
		category: 'Crafts',
		color: '#a3451f',
		badge: 'Living Tradition',
		origin: 'Tanauan Pottery Guilds',
		desc: '"Daba" is the Waray-Waray term for clay pots. The potters of Tanauan have preserved this trade, art, and livelihood since way back when.',
		story:
			'"Daba" is a Waray-Waray term for clay pots. The potters of Tanauan, Leyte have been with the municipality from since way back when. It\'s common practice for homeowners and garden enthusiasts to head there for their gardening pot and clay cooking pot needs. These earthen-wares have been a part of our tradition. It has been a trade, an art, and a livelihood for many of them, and we Leyteños ought to be good supporters and allow them not only to continue but to flourish. Classic, conventional pots, Zen garden-inspired and curvy jars, it\'s all there. Demand for bricks is increasing too. Lady potters make close to 20 per day depending on the demand. Since Typhoon Yolanda, the mountain-scape changed in Tanauan and the quality of the soil has decreased, filled with pebbles and other artifacts, but the potters are passionately doing their best.',
		notes: ['Conventional Pots', 'Zen Garden Jars', 'Traditional Bricks'],
		ingredients: ['Tanauan Silt Clay', 'Natural Sand Temper', 'Wood-Fired Kiln Ceramic']
	},
	{
		id: 'banig',
		title: 'Banig',
		name: 'Banig & Bariw Weaves',
		localName: 'Bariw (Pandanus Copelandii)',
		category: 'Crafts',
		color: '#f0bd3b',
		darkText: true,
		badge: 'Resilient Heritage',
		origin: 'Tanauan Weavers & Artisans',
		desc: 'Handwoven from bariw leaves (pandan), crafted into durable mats, bags, and decor, alongside post-Yolanda coconut shell and wood artifacts.',
		story:
			"Banig is popularly known as a product from bariw leaves (common name pandan) scientifically known as Pandanus Copelandii which belongs to the Pandanaceae family. Bariw has a versatile economic use; it can be made into mats, hats, baskets, slippers, handbags, portfolios, decors and other fancy articles which are long lasting and well-crafted by the Tanauanons through hardworking hands which makes it extra special. Bariw products like banig could not only be tapped as fancy articles but could even surpass the quality and style of other fashionable attire not only locally but even internationally. There are also native products that reflect the resilience of the community in Tanauan, Leyte. When the municipality was struck by Yolanda, the worst typhoon in the country's history, Tanauanons nonetheless found strength and inspiration for their art. For instance, there were hand-cut, hand-carved coconut shell adornments, as well as rosary beads crafted from wood debris left by the typhoon.",
		notes: ['Bariw Leaf Mats', 'Handbags & Portfolios', 'Hand-Carved Coconut Shell Art'],
		ingredients: [
			'Bariw Leaves (Pandan)',
			'Natural Botanical Dyes',
			'Hand-Carved Coconut Shells',
			'Typhoon Wood Beads'
		]
	},
	{
		id: 'bulad',
		title: 'Bulad',
		name: 'Bulad (Dried Fish)',
		localName: 'Bulad (Waray-Waray Dried Fish)',
		category: 'Marine',
		color: '#1f4a63',
		badge: 'Beach Seine Catch',
		origin: 'Coastal Tanauan Shoreline',
		desc: '“Bulad” is the Waray-Waray term for dried fish, caught using the traditional beach seine fishing method along the coast of Tanauan.',
		story:
			'“Bulad” is a Waray-Waray term for dried fish. Fishermen pull their nets as they perform the beach seine method of fishing at the coastal town of Tanauan, Leyte. The fisherman inspects fish caught and laid out to dry along the beach of Tanauan, Leyte.',
		notes: ['Beach Seine Method', 'Sun-Dried on Bamboo', 'Coastal Morning Harvest'],
		ingredients: ['Fresh Beach Seine Catch', 'Solar Sea Salt', 'Pacific Sun & Ocean Breeze']
	},
	{
		id: 'tuba',
		title: 'Tuba and su‑oy',
		name: 'Tuba & Su-oy (Wine & Vinegar)',
		localName: 'Tuba & Su-oy han Niyog',
		category: 'Others',
		color: '#6f1230',
		badge: 'Mananggiti Harvest',
		origin: 'Tanauan Coconut Groves',
		desc: '“Tuba” is Waray-Waray for fermented coconut wine with barok, while “Su-oy” is natural coconut vinegar from fermented palm sap.',
		story:
			'“Tuba” is a Waray-Waray term for coconut wine and this is a fermented drink primarily composed of coconut sap and barok while “Su-oy” is a term for the coconut vinegar and this came from the fermented coconut sap. These products are commonly found in the municipality. Further, being a commodity, can be a source of income on the part of the “mananggiti” and anyone who wishes to sell it.',
		notes: ['Tuba Wine with Barok', 'Su-oy Fermented Vinegar', 'Harvested by Mananggiti'],
		ingredients: [
			'Fresh Coconut Palm Sap',
			'Natural Barok Bark (for Tuba)',
			'Fermented Coconut Vinegar (Su-oy)'
		]
	}
];

export const making = [
	{
		photo: 'binagol',
		title: 'Binagol',
		subtitle: 'Taro harvest and caramel',
		text: 'Talyan taro is slow-simmered with rich coconut milk and muscovado sugar for hours until velvety. A luscious brown sugar caramel is poured into the bottom of a halved coconut shell, covered with the taro dough, and wrapped securely in banana leaves.'
	},
	{
		photo: 'tablea',
		title: 'Tablea and sikwate',
		subtitle: 'Rolling and roasting cacao',
		text: 'Cacao beans are harvested, fermented, and sun-dried before being fire-roasted, peeled, and ground into a smooth cacao mass. Formed into classic balls or tablets ("tablear"), it yields a rich full-fat base for steaming morning sikwate.'
	},
	{
		photo: 'daba',
		title: 'Daba pottery',
		subtitle: 'Hand-molded by Tanauan’s lady potters',
		text: 'Lady potters in Tanauan produce close to 20 clay pots and curvy jars per day. From classic cooking pots to Zen garden-inspired jars and building bricks, each piece is hand-turned and kiln-fired, keeping this ancient Leyteño trade and livelihood flourishing.'
	},
	{
		photo: 'banig',
		title: 'Bariw and bamboo weaving',
		subtitle: 'Mats, bags, and crafts from the storm',
		text: 'Bariw leaves are harvested and hand-woven into durable banig mats, hats, bags, and portfolios. Reflecting community resilience, local artisans also craft hand-carved coconut shell adornments and rosary beads from wood debris.'
	}
];

/** `with` is a photo name, or a drink drawn as a cup. */
export const pairings = [
	{
		first: 'binagol',
		with: 'tablea',
		title: 'Binagol and hot sikwate',
		text: 'The rich caramel notes of Binagol balance the deep, earthy bitterness of 100% native cacao hot chocolate.'
	},
	{
		first: 'bulad',
		with: 'tuba',
		title: 'Crispy bulad and spiced su-oy',
		text: 'Golden-fried dried fish dipped in tangy, chili-infused coconut vinegar alongside steaming garlic fried rice.'
	},
	{
		first: 'lechon',
		with: 'tuba',
		title: 'Lechon and tuba vinegar',
		text: 'Crackling roast pork paired with aged palm vinegar cuts through richness and heightens the lemongrass aroma.'
	},
	{
		first: 'moron',
		with: 'coffee',
		title: 'Moron and barako coffee',
		text: 'Warm, steamed chocolate-swirled moron served alongside fresh Visayan drip coffee for the quintessential afternoon merienda.'
	}
];

export const alsoMade = [
	[
		'Virgin coconut oil',
		'Made from local coconuts, and one of the products the town is recognized for.'
	],
	['Bahalina tuba', 'A local wine made by fermenting coconut sap. It goes well with lechon.'],
	['Sarungsong', 'A native delicacy, made in town along with binagol and moron.'],
	[
		'Brooms, bolos, and plows',
		'Local makers also produce soft brooms, bolo knives, plows, and ceramics.'
	]
];
