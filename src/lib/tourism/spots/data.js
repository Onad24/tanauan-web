// Everything the Tourist Spots page shows.
const files = import.meta.glob(
	['./photos/*.webp', '../heritage/photos/{church,hall,pasaka}.webp'],
	{ eager: true, query: '?url', import: 'default' }
);
const shared = { 'church-close': 'church', hall: 'hall', pasaka: 'pasaka' };
export const photo = (name) =>
	files[shared[name] ? `../heritage/photos/${shared[name]}.webp` : `./photos/${name}.webp`];

/**
 * The drone photos in flight order. `focus` is the part to keep in view on a narrow screen.
 * `next` says how to reach the following photo:
 *   from / to  the same four points on the ground in this photo and the next, so one flies into the other
 *   zoom       how much larger the ground is in the next photo
 *   cloud      no shared ground, so pass through cloud of this color
 */
export const frames = [
	{
		name: 'coast',
		focus: [0.42, 0.6],
		next: {
			from: [
				[-0.3157, 0.3428],
				[0.4194, 0.1279],
				[-0.3138, 1.0474],
				[0.4213, 0.8325]
			],
			to: [
				[0.12, 0.15],
				[0.88, 0.15],
				[0.12, 0.9],
				[0.88, 0.9]
			],
			zoom: 1
		}
	},
	{ name: 'shore', focus: [0.72, 0.6], next: { cloud: [0.95, 0.97, 0.98] } },
	{
		name: 'town',
		focus: [0.52, 0.5],
		next: {
			from: [
				[0.1829, 0.1091],
				[0.8201, 0.1175],
				[0.3133, 0.4352],
				[0.7148, 0.4401]
			],
			to: [
				[0.12, 0.15],
				[0.88, 0.15],
				[0.12, 0.9],
				[0.88, 0.9]
			],
			zoom: 1.6
		}
	},
	{
		name: 'nearer',
		focus: [0.52, 0.5],
		next: {
			from: [
				[0.1882, 0.3306],
				[0.7866, 0.3099],
				[0.435, 0.959],
				[0.7567, 0.9382]
			],
			to: [
				[0.12, 0.15],
				[0.88, 0.15],
				[0.12, 0.9],
				[0.88, 0.9]
			],
			zoom: 1.45
		}
	},
	{
		name: 'church',
		focus: [0.51, 0.4],
		next: {
			from: [
				[0.2465, 0.2716],
				[0.7539, 0.2535],
				[0.3538, 0.6497],
				[0.6508, 0.6417]
			],
			to: [
				[0.12, 0.15],
				[0.88, 0.15],
				[0.12, 0.9],
				[0.88, 0.9]
			],
			zoom: 1.7
		}
	},
	{ name: 'plaza', focus: [0.5, 0.5], next: { cloud: [0.95, 0.97, 0.98] } },
	// Straight down onto the letters, turning to face them
	{
		name: 'above',
		focus: [0.24, 0.4],
		next: {
			from: [
				[0.1487, 0.324],
				[0.1487, 0.218],
				[0.169, 0.324],
				[0.169, 0.218]
			],
			to: [
				[0.24, 0.36],
				[0.75, 0.36],
				[0.24, 0.67],
				[0.75, 0.67]
			],
			zoom: 8.55,
			wisp: [0.8, 0.84, 0.87],
			late: true
		}
	},
	{
		name: 'sign',
		focus: [0.49, 0.5],
		next: {
			from: [
				[0.24, 0.36],
				[0.75, 0.36],
				[0.24, 0.67],
				[0.75, 0.67]
			],
			to: [
				[0.487, 0.39],
				[0.533, 0.39],
				[0.487, 0.42],
				[0.533, 0.42]
			],
			zoom: 0.09,
			late: true
		}
	},
	{
		name: 'dusk',
		focus: [0.51, 0.5],
		next: {
			from: [
				[-0.1617, -0.042],
				[1.058, 0.1121],
				[-0.1032, 0.8527],
				[1.1165, 1.0068]
			],
			to: [
				[0.12, 0.15],
				[0.88, 0.15],
				[0.12, 0.9],
				[0.88, 0.9]
			],
			zoom: 0.65
		}
	},
	{ name: 'night', focus: [0.52, 0.5], next: { cloud: [0.3, 0.27, 0.3] } },
	{ name: 'sun', focus: [0.47, 0.5] }
];

/** Labels that stay on their building while the camera moves: photo number, then where in that photo. */
export const pins = [
	{
		id: 'parish-church',
		label: 'Parish church',
		at: {
			2: [0.525, 0.235],
			3: [0.525, 0.36],
			4: [0.52, 0.165],
			5: [0.525, 0.045],
			8: [0.5, 0.21],
			9: [0.525, 0.29]
		}
	},
	{
		id: 'i-love-tanauan-marker',
		label: 'I Love Tanauan',
		at: {
			3: [0.54, 0.605],
			4: [0.5, 0.385],
			5: [0.495, 0.31],
			6: [0.145, 0.27],
			8: [0.51, 0.385],
			9: [0.523, 0.45]
		}
	}
];

/** Every place, grouped as listed. A place without a `view` sits under cloud until its photo arrives. */
export const places = [
	{
		id: 'tanauan-shoreline',
		group: 'The coast',
		name: 'Tanauan Shoreline & Beaches',
		line: 'Sun-drenched Pacific shores, gentle surf, and Eastern Visayas’ famed skimboarding haven',
		view: { photo: 'shore', x: 0.75, y: 0.6 },
		story:
			'Where the calm waters of the Leyte Gulf meet powdery golden sands and rustling coconut palms. Tanauan’s coastal stretch is celebrated throughout Eastern Visayas as a cradle of skimboarding culture, family weekend cottage retreats, and tranquil seaside strolls. Whether you are swimming in gentle morning tides, sharing grilled seafood under native nipa huts, or photographing dramatic coastal twilights, Tanauan’s beaches embody the soothing magic of tropical island life.',
		where: 'Coastal Boulevard, Barangays Bislig, San Roque & Sta. Cruz, Tanauan, Leyte 6502',
		there:
			'Stretching along the historic Leyte Gulf, accessible via Bislig Beach Road and Calogcog Coastal Embankment. Home to welcoming beachfront cottage retreats including Hidden Beach Resort and Shaira’s Beach Resort.',
		map: 'https://www.google.com/maps/search/?api=1&query=Tanauan+Beach+Bislig+Tanauan+Leyte',
		doing: 'Beach Recreation, Skimboarding & Sunset Dining',
		when: 'Sunrise (5:30 AM – 7:00 AM) & Golden Hour (4:30 PM – 6:00 PM)',
		cost: 'Public Shoreline: Free. Private Resort Cottages Available',
		tip: 'Arrive at sunrise in Barangay Bislig to catch local skimboard enthusiasts riding the shoreline waves against the golden dawn over Leyte Gulf.',
		love: [
			'Eastern Visayas birthplace and championship venue for coastal skimboarding culture',
			'Dotted with welcoming family-operated beach resorts including Hidden Beach Resort & Shaira’s Beach Resort',
			'Expansive open-air nipa cottages, seaside picnic pavilions, and fresh seafood grills',
			'Wide coastal promenade perfect for sunrise jogs, seaside cycling, and evening strolls'
		],
		gallery: [
			{
				src: '/tourist-spots-web/tanauan-shoreline/Tanauan_Leyte_Beach_4.webp',
				title: 'Golden Shoreline',
				caption: 'Gentle waves rolling onto the Tanauan coast during radiant morning light'
			},
			{
				src: '/tourist-spots-web/tanauan-shoreline/Hidden_Beach_Resort.webp',
				title: 'Hidden Beach Resort',
				caption: 'Welcoming beachfront recreation area and cottage facilities in Bislig'
			},
			{
				src: '/tourist-spots-web/tanauan-shoreline/Hidden_Beach_Resort_2.webp',
				title: 'Seaside Cottages',
				caption: 'Traditional open-air beach cottages shaded by native palms'
			},
			{
				src: '/tourist-spots-web/tanauan-shoreline/Hidden_Beach_Resort_3.webp',
				title: 'Resort Pavilion',
				caption: 'Community event and seaside dining pavilions along the shore'
			},
			{
				src: '/tourist-spots-web/tanauan-shoreline/Shaira_s_Beach_Resort.webp',
				title: "Shaira's Beach Resort",
				caption: 'Relaxing coastal accommodations along Tanauan shoreline'
			},
			{
				src: '/tourist-spots-web/tanauan-shoreline/Tanauan_Leyte_Beach_Sta__Cruz.webp',
				title: 'Sta. Cruz Beachfront',
				caption: 'Serene natural coastline in Barangay Sta. Cruz'
			},
			{
				src: '/tourist-spots-web/tanauan-shoreline/Tanauan_Leyte_Beach_Sta__Cruz_2.webp',
				title: 'Coastal Vista',
				caption: 'Pristine shoreline views stretching towards the Pacific horizon'
			}
		]
	},
	{
		id: 'parish-church',
		group: 'Faith and heritage',
		name: 'Our Lady of the Assumption Parish Church',
		line: 'Centuries of steadfast Catholic devotion, historic masonry, and Waray resilience',
		view: { photo: 'church-close', x: 0.5, y: 0.5 },
		story:
			'Standing as the spiritual sanctuary and architectural crown of Tanauan, Our Lady of the Assumption Parish Church was completed in 1704, during the Spanish colonial era. This majestic stone sanctuary has withstood typhoons, seismic tremors, and the tests of wartime history. With its dignified facade, soaring belfry, and tranquil landscaped courtyard, it serves as the sacred heart of the annual Pasaka Festival feast day.',
		where: '4278+5XH, Asuncion, Tanauan, 6502 Leyte',
		there:
			'Positioned right along Real Street in Barangay Asuncion, directly across from the Tanauan Public Plaza Promenade and 150m south of the Municipal Hall.',
		map: 'https://www.google.com/maps/search/?api=1&query=4278%2B5XH%2C+Asuncion%2C+Tanauan%2C+6502+Leyte',
		doing: 'Cultural Pilgrimage, Spanish-Era Architecture & Prayer',
		when: 'Daily Morning Services & Annual August 15 Patronal Feast',
		cost: 'Free & Open to All Devotees and Respectful Visitors',
		tip: 'Step inside the church courtyard in the late afternoon to admire the intricate masonry work on the facade, then cross the street for sunset refreshments at the town plaza.',
		love: [
			'Historic Spanish-colonial stone belfry and architectural sanctuary commanding the Poblacion skyline',
			'Sacred spiritual center of Tanauan’s patronal feast and grand Pasaka Festival each August',
			'Peaceful walled courtyard and prayer garden surrounded by mature heritage trees',
			'Must-visit pilgrimage landmark featured in Eastern Visayas faith-tourism itineraries'
		],
		gallery: [
			{
				src: '/Tourism/church/chruch-1.jpg',
				title: 'The church from the street',
				caption: 'The parish church from the street'
			},
			{
				src: '/Tourism/church/church-2.jpg',
				title: 'Bell tower',
				caption: 'The bell tower and facade'
			},
			{
				src: '/tourist-spots-web/our-lady-of-the-assumption-parish-church/_MG_1665_JPG.webp',
				title: 'Church Facade & Belfry',
				caption: 'The distinguished stone and masonry exterior of the parish church'
			},
			{
				src: '/tourist-spots-web/our-lady-of-the-assumption-parish-church/_MG_1668_JPG.webp',
				title: 'Historic Belfry Tower',
				caption: 'The bell tower rising gracefully above the Poblacion skyline'
			},
			{
				src: '/tourist-spots-web/our-lady-of-the-assumption-parish-church/_MG_1672_JPG.webp',
				title: 'Parish Courtyard',
				caption: 'Serene plaza and open grounds fronting the church complex'
			}
		]
	},
	{
		id: 'jaime-de-veyra-marker',
		group: 'Monuments',
		name: 'Jaime C. de Veyra Historical Marker',
		line: 'Honoring Tanauan’s native son, first Filipino Governor of Leyte, and father of the National Language',
		story:
			'Tanauan is the proud cradle of Don Jaime Carlos de Veyra (1873–1963)—one of the most eminent patriots, scholars, and public servants in Philippine history. This official Level II National Historical Commission of the Philippines (NHCP) marker and sculpted bronze bust commemorate de Veyra’s extraordinary contributions: serving as the first Filipino Governor of Leyte (1906), Philippine Resident Commissioner to the United States Congress (1917–1923), and the founding Director of the Institute of National Language (Surian ng Wikang Pambansa).',
		where:
			'Tanauan Public Plaza Promenade (along Real Street), Barangay Poblacion, Tanauan, Leyte 6502',
		there:
			'Situated within the manicured northern garden promenade of Tanauan Public Plaza, directly facing the town square behind the historic Presidencia / Municipal Hall.',
		map: 'https://www.google.com/maps/search/?api=1&query=Tanauan+Public+Plaza+Promenade+along+Real+Street+Barangay+Poblacion+Tanauan+Leyte+6501',
		doing: 'Historical Discovery, Educational Tourism & Civic Tribute',
		when: 'Daytime Visits (7:00 AM – 5:30 PM) for Guided Historical Walks',
		cost: 'Free Public Access (Located in Public Plaza Grounds)',
		tip: 'Read the official bilingual NHCP marker bronze plaque mounted on the monument base to discover how this Tanauan native shaped the modern Filipino national language.',
		love: [
			'Official NHCP historical marker and distinguished bronze bust portrait unveiled to honor de Veyra’s legacy',
			'Celebrates his monumental role in institutionalizing Tagalog as the foundation of the Filipino national language',
			'Nestled among landscaped garden beds and shaded walkways in the Tanauan Public Plaza',
			'An essential stop for cultural heritage scholars, students, and history enthusiasts touring Leyte'
		],
		gallery: [
			{
				src: '/tourist-spots-web/jaime-c-de-veyra-historical-marker/photo_2026-09-15_10-53-04.webp',
				title: 'Official NHCP Marker Plaque',
				caption: 'Official historical narrative plaque honoring Don Jaime C. de Veyra'
			},
			{
				src: '/tourist-spots-web/jaime-c-de-veyra-historical-marker/photo_2026-09-15_10-53-00.webp',
				title: 'Commemorative Monument',
				caption: 'Full view of the monument within the public plaza landscaped setting'
			},
			{
				src: '/tourist-spots-web/jaime-c-de-veyra-historical-marker/photo_2026-09-15_10-53-02.webp',
				title: 'Sculpted Bronze Bust',
				caption: 'Sculpted likeness of the revered statesman, linguist, and historian'
			},
			{
				src: '/tourist-spots-web/jaime-c-de-veyra-historical-marker/photo_2026-09-15_10-53-05.webp',
				title: 'Garden Plaza Setting',
				caption: 'Manicured civic surroundings reflecting historical reverence'
			},
			{
				src: '/tourist-spots-web/jaime-c-de-veyra-historical-marker/photo_2026-09-15_10-53-06.webp',
				title: 'Monument Pedestal Detail',
				caption: 'Close-up perspective of the granite memorial pedestal'
			}
		]
	},
	{
		id: 'surge-of-hope',
		group: 'Monuments',
		name: 'Surge of Hope Monument',
		line: 'A breathtaking coastal sculpture celebrating unyielding resilience, global solidarity, and rebirth',
		story:
			'Rising boldly against the horizon of the Leyte Gulf, the Surge of Hope monument is Tanauan’s most stirring civic memorial. Built in sacred remembrance of the lives lost during Super Typhoon Yolanda (Haiyan) and in gratitude for the global outpouring of compassion, its soaring sculptural wave captures the journey from profound heartbreak to triumphant resurrection. It stands as an eternal tribute to the courage, solidarity, and indomitable spirit of the Waray people.',
		where: 'Coastal Embankment Promenade, Barangay Calogcog / Bislig, Tanauan, Leyte 6502',
		there:
			'Perched prominently along the newly developed coastal protection boulevard and seawall promenade in Barangay Calogcog, overlooking the expansive waters of Leyte Gulf.',
		map: 'https://www.google.com/maps/search/?api=1&query=Surge+of+Hope+Monument+Tanauan+Leyte',
		doing: 'Memorial Reflection, Panoramic Ocean Views & Sunset Photography',
		when: 'Late Afternoon (4:45 PM – 6:15 PM) for Sunset Reflections',
		cost: 'Free Public Access. Open 24/7',
		tip: 'Visit around 5:15 PM when the sun dips behind the mountains, casting brilliant amber and violet light through the soaring curves of the wave sculpture.',
		love: [
			'Iconic wave-like architectural sculpture symbolizing courage rising above the storm surge',
			'Panoramic oceanfront promenade with unobstructed vantage points across the historic Leyte Gulf',
			'Sacred gathering site for the solemn annual November 8 candlelight remembrance ceremony',
			'Inspiring testament to international recovery partnerships and Tanauan’s remarkable revival'
		],
		gallery: [
			{
				src: '/tourist-spots-web/surge-of-hope/_MG_1716_JPG.webp',
				title: 'Surge of Hope Against Sea & Sky',
				caption: 'Monumental wave sculpture looking out towards the waters of the Leyte Gulf'
			},
			{
				src: '/tourist-spots-web/surge-of-hope/_MG_1706_JPG.webp',
				title: 'Sculptural Wave Base',
				caption: 'Artistic wave contours reflecting the surge and the rising spirit'
			},
			{
				src: '/tourist-spots-web/surge-of-hope/_MG_1707_JPG.webp',
				title: 'Memorial Plaza Overlook',
				caption: 'Wide perspective of the seaside memorial and public viewing terrace'
			},
			{
				src: '/tourist-spots-web/surge-of-hope/_MG_1717_JPG.webp',
				title: 'Horizon Perspective',
				caption: 'Dramatic framing of the Leyte Gulf through the memorial structure'
			},
			{
				src: '/tourist-spots-web/surge-of-hope/_MG_1719_JPG.webp',
				title: 'Monument Architecture',
				caption: 'Clean structural lines crafted to withstand coastal elements'
			},
			{
				src: '/tourist-spots-web/surge-of-hope/_MG_1724_JPG.webp',
				title: 'Coastal Walkway',
				caption: 'Paved shoreline promenade popular with visitors and evening strollers'
			},
			{
				src: '/tourist-spots-web/surge-of-hope/_MG_1726_JPG.webp',
				title: 'Sunset Glow',
				caption: 'Warm golden light bathing the monument during twilight'
			}
		]
	},
	{
		id: 'haiyan-hotel-and-resort',
		group: 'A place to stay',
		name: 'Haiyan Hotel and Resort',
		line: 'Modern comforts, refreshing swimming pools, and signature Leyteño hospitality',
		story:
			'Experience premier comfort and welcoming Leyte hospitality at Haiyan Hotel and Resort. Designed for vacationing families, business delegates, and celebratory gatherings, this full-service property features well-appointed guestrooms, an inviting tropical outdoor swimming pool, and banquet convention halls. Combining peaceful suburban ambiance with immediate access to Tanauan’s key tourist attractions, it is the municipal anchor of local tourism hospitality.',
		where: 'Maharlika Highway (Pan-Philippine Hwy), Barangay Bislig, Tanauan, Leyte 6502',
		there:
			'Situated directly along the main national transit corridor connecting Tacloban City (18 km north) and Dulag, just 3 minutes from the Tanauan town center and Poblacion.',
		map: 'https://www.google.com/maps/search/?api=1&query=Haiyan+Hotel+and+Resort+Tanauan+Leyte',
		doing: 'Hotel Accommodations, Poolside Relaxation, Dining & Events',
		when: 'Year-Round Stays, Weekend Family Gateways & Private Functions',
		cost: 'Room Bookings & Pool Day Pass Rates Available at Front Desk',
		tip: 'An ideal base camp for travelers exploring Leyte—spend your afternoon touring Poblacion heritage sites and cool off in Haiyan Hotel’s pool by evening.',
		love: [
			'Contemporary air-conditioned rooms and suites with private balconies and modern amenities',
			'Sparkling outdoor swimming pool bordered by sun loungers and tropical landscape gardens',
			'Spacious multi-purpose banquet hall hosting conferences, weddings, and municipal gatherings',
			'Prime location along Maharlika Highway with generous secured parking and 24/7 guest service'
		],
		gallery: [
			{
				src: '/tourist-spots-web/haiyan-hotel-and-resort/_MG_3033_JPG.webp',
				title: 'Resort Facade & Entrance',
				caption: 'Welcoming front entrance and porte-cochere of Haiyan Hotel and Resort'
			},
			{
				src: '/tourist-spots-web/haiyan-hotel-and-resort/_MG_3034_JPG.webp',
				title: 'Hotel Grounds & Driveway',
				caption: 'Spacious landscaped arrival driveway and guest parking area'
			},
			{
				src: '/tourist-spots-web/haiyan-hotel-and-resort/_MG_3035_JPG.webp',
				title: 'Accommodation Wing',
				caption: 'Multi-level accommodation wings featuring modern balcony architecture'
			},
			{
				src: '/tourist-spots-web/haiyan-hotel-and-resort/_MG_3037_JPG.webp',
				title: 'Tropical Landscaping',
				caption: 'Lush greenery and ornamental palms bordering the hotel grounds'
			},
			{
				src: '/tourist-spots-web/haiyan-hotel-and-resort/_MG_3038_JPG.webp',
				title: 'Courtyard & Leisure Area',
				caption: 'Open-air courtyard ideal for morning coffee and evening gatherings'
			},
			{
				src: '/tourist-spots-web/haiyan-hotel-and-resort/_MG_3039_JPG.webp',
				title: 'Architectural View',
				caption: 'Clean structural aesthetics reflecting modern hospitality standards'
			}
		]
	},
	{
		id: 'tanauan-public-plaza',
		group: 'Around the plaza',
		name: 'Tanauan Public Plaza & Freedom Park',
		line: 'Ancient shade canopies, the iconic central pavilion, and lively evening gatherings',
		view: { photo: 'plaza', x: 0.5, y: 0.6 },
		story:
			'Feel the vibrant heartbeat of Tanauan at the historic Public Plaza and Freedom Park. Shaded by ancient canopy trees and crisscrossed with paved promenades, this beloved civic green is where generations of Tanauanons connect. Featuring an iconic central bandstand pavilion, landscaped floral gardens, and peaceful seating areas, the plaza comes alive each day with student groups, morning joggers, festive bazaars, and musical assemblies.',
		where:
			'Tanauan Public Plaza Promenade (along Real Street), Barangay Poblacion, Tanauan, Leyte 6502',
		there:
			'Tanauan’s central civic town square promenade along Real Street, bordered by the Municipal Hall / Presidencia to the north and the parish grounds.',
		map: 'https://www.google.com/maps/search/?api=1&query=Tanauan+Public+Plaza+Promenade+along+Real+Street+Barangay+Poblacion+Tanauan+Leyte+6501',
		doing: 'Leisure Strolls, Street Snacks, Community Concerts & People-Watching',
		when: 'Late Afternoon into Evening (4:00 PM – 9:00 PM) for Community Buzz',
		cost: 'Free Public Park. Open Daily 24/7',
		tip: 'Visit between 5:00 PM and 7:00 PM when the plaza fills with local families and food carts—enjoy warm Waray street food under illuminated heritage trees.',
		love: [
			'Iconic covered bandstand pavilion hosting live musical performances, civic assemblies, and fiesta dances',
			'Wide pedestrian walkways shaded by mature acacia and mahogany trees with ambient night lights',
			'Directly integrates the Jaime C. de Veyra Historical Marker and the “I Love Tanauan” sign',
			'Vibrant epicenter for Christmas light festivals, fiesta food fairs, and Pasaka street-dancing rehearsals'
		],
		gallery: [
			{
				src: '/tourist-spots-web/tanauan-leyte-public-plaza-freedom-park/_MG_1657_JPG.webp',
				title: 'Freedom Park Greenery',
				caption: 'Vibrant green lawns, pedestrian paths, and canopy trees in the town plaza'
			},
			{
				src: '/tourist-spots-web/tanauan-leyte-public-plaza-freedom-park/_MG_1660_JPG.webp',
				title: 'Plaza Pavilion & Promenade',
				caption: 'Covered central gathering space and civic assembly grounds'
			},
			{
				src: '/tourist-spots-web/tanauan-leyte-public-plaza-freedom-park/_MG_1661_JPG.webp',
				title: 'Heritage Trees & Pathways',
				caption: 'Mature shade trees providing a cool, welcoming retreat in the center of town'
			}
		]
	},
	{
		id: 'i-love-tanauan-marker',
		group: 'Around the plaza',
		name: 'I Love Tanauan Landmark',
		line: 'Vibrant typography, tourism color tiles, and the premier must-visit travel snapshot spot',
		view: { photo: 'sign', x: 0.49, y: 0.6 },
		story:
			'No journey to Tanauan is complete without capturing your keepsake photograph at the colorful “I Love Tanauan” landmark. Generously donated by Mayor Gina Merilo and her family as an expression of enduring civic affection, this bold three-dimensional typographical installation features bright tourism color mosaic patterns, a sculptural heart, and the embossed Municipal Seal of Tanauan. It is the town’s undisputed #1 photo destination for tourists and proud residents alike.',
		where:
			'Tanauan Public Plaza Promenade (along Real Street), Barangay Poblacion, Tanauan, Leyte 6502',
		there:
			'Positioned on the front landscaped garden lawn of the Tanauan Public Plaza Promenade facing Real Street, right at the main pedestrian entrance of the town square.',
		map: 'https://www.google.com/maps/search/?api=1&query=Tanauan+Public+Plaza+Promenade+along+Real+Street+Barangay+Poblacion+Tanauan+Leyte+6501',
		doing: 'Souvenir Photography, Civic Pride & Social Media Check-Ins',
		when: 'Daylight for Vibrant Colors (9:00 AM – 4:00 PM) or Illuminated at Night',
		cost: 'Free Public Access. Open 24/7',
		tip: 'Take a medium-wide photo from the paved plaza pathway to capture the colorful patterned letters, the heart emblem, and the surrounding green foliage in a single frame.',
		love: [
			'Bold three-dimensional typographic sculpture adorned with Philippine tourism color patterns',
			'Embossed with the official Municipal Seal of Tanauan, Leyte',
			'Tanauan’s most photographed, shared, and geo-tagged travel milestone on social media',
			'Situated on manicured floral lawns with bright evening illumination for night photos'
		],
		gallery: [
			{
				src: '/tourist-spots-web/i-love-tanauan-marker/_MG_1758_JPG.webp',
				title: 'I Love Tanauan Monument',
				caption: 'Full front perspective of the vibrant civic letters and heart sculpture'
			},
			{
				src: '/tourist-spots-web/i-love-tanauan-marker/_MG_1759_JPG.webp',
				title: 'Plaza Landmark Setting',
				caption: 'The letters positioned proudly against the open plaza backdrop'
			},
			{
				src: '/tourist-spots-web/i-love-tanauan-marker/_MG_1762_JPG.webp',
				title: 'Golden Afternoon View',
				caption: 'Sunlight highlighting the colorful pattern-filled letter design'
			},
			{
				src: '/tourist-spots-web/i-love-tanauan-marker/_MG_1765_JPG.webp',
				title: 'Plaza Gardens Frame',
				caption: 'Landscaped floral beds framing the popular civic photo destination'
			},
			{
				src: '/tourist-spots-web/i-love-tanauan-marker/_MG_1769_JPG.webp',
				title: 'Angle Perspective',
				caption: 'Dynamic view showcasing the depth and craftsmanship of the installation'
			}
		]
	},
	{
		id: 'tanauan-municipal-hall',
		group: 'Around the plaza',
		name: 'Tanauan Municipal Hall & Historic Presidencia',
		line: 'The stately seat of municipal governance, heritage columns, and civic pride',
		view: { photo: 'hall', x: 0.5, y: 0.5 },
		story:
			'A stately testament to public leadership and civic heritage, the Tanauan Municipal Hall complex is anchored by the historic Presidencia building. Featuring dignified classical columns, a balanced pediment portico, and restored neoclassical detailing, this civic beacon houses the executive offices, council chambers, and public service centers of the municipality. The open ceremonial courtyard hosts weekly flag raisings, holiday commemorations, and civic celebrations.',
		where: 'Real Street, Barangay Poblacion, Tanauan, Leyte 6502',
		there:
			'Located immediately adjacent to the northern border of Tanauan Public Plaza, opposite the Tanauan Police Station and a short 1-minute walk from Our Lady of the Assumption Parish Church.',
		map: 'https://www.google.com/maps/search/?api=1&query=Tanauan+Municipal+Hall+Tanauan+Leyte',
		doing: 'Heritage Architecture Appreciation & Municipal Tourism Assistance',
		when: 'Regular Office Hours (Mon–Fri, 8:00 AM – 5:00 PM) for Tourism Inquiries',
		cost: 'Free Public Access (Government Grounds)',
		tip: 'Drop by the Municipal Tourism Office located on the ground floor to pick up official town maps and get personalized guidance on local attractions.',
		love: [
			'Restored neoclassical Presidencia facade reflecting early-20th-century Philippine civic architecture',
			'Central headquarters of the Municipal Tourism Office, ready to welcome visitors and researchers',
			'Expansive paved ceremonial courtyard fronting the town’s primary administrative offices',
			'Centrally positioned within the walkable Poblacion heritage and civic district'
		],
		gallery: [
			{
				src: '/Tourism/municipyo/_MG_1774.JPG',
				title: 'Municipal hall',
				caption: 'The front of the municipal hall'
			},
			{
				src: '/Tourism/municipyo/municipyo-1.jpg',
				title: 'Municipal hall from the side',
				caption: 'The side of the municipal hall'
			},
			{
				src: '/tourist-spots-web/tanauan-municipal-hall/Tanauan_Presidencia.webp',
				title: 'Historic Presidencia Facade',
				caption: 'The iconic Presidencia building with classical pediment and portico'
			},
			{
				src: '/tourist-spots-web/tanauan-municipal-hall/Front_of_Tanauan_Municipal_Hall.webp',
				title: 'Municipal Hall Complex',
				caption: 'Main civic administrative building fronting the municipal grounds'
			},
			{
				src: '/tourist-spots-web/tanauan-municipal-hall/Tanauan_Presidencia_.webp',
				title: 'Architectural Details',
				caption: 'Fine architectural craftsmanship on the restored Presidencia structure'
			}
		]
	},
	{
		id: 'heart-handshape-marker',
		group: 'Around the plaza',
		name: 'Heart Handshape Marker',
		line: 'Two sculpted hands framing the Pacific horizon in an unforgettable celebration of love',
		story:
			'Framing the boundless blue horizon of the Leyte Gulf, the Heart Handshape Marker is one of Tanauan’s most charming and romantic coastal landmarks. Crafted in the likeness of two white hands joining together to shape an open heart window over the sea, this touching sculpture bears the Waray inscription: “Simbolo han GUGMA han pamilya Merilo, donasyon ni Mayor Gina E. Merilo.” It has become an instant sensation for couples, families, and solo travelers wanting to frame the sea in love.',
		where:
			'Tanauan Public Plaza Promenade (along Real Street), Barangay Poblacion, Tanauan, Leyte 6502',
		there:
			'Installed along the Tanauan Public Plaza Promenade on Real Street, framing the open sky and lush civic gardens in a touching symbol of love for the community.',
		map: 'https://www.google.com/maps/search/?api=1&query=Tanauan+Public+Plaza+Promenade+along+Real+Street+Barangay+Poblacion+Tanauan+Leyte+6501',
		doing: 'Creative Photography, Sunrise Viewing & Coastal Romance',
		when: 'Golden Sunrise (5:30 AM – 6:45 AM) & Late Afternoon Twilight',
		cost: 'Free Public Access. Open 24/7',
		tip: 'Stand slightly back and align your camera so that the morning sunrise or the ocean horizon is centered precisely inside the open heart formed by the sculpted hands.',
		love: [
			'Interactive sculptural hands creating an open heart window overlooking the Leyte Gulf',
			'Exceptional photo composition framing either the morning sunrise or distant ocean waves',
			'Located along the refreshing, paved seawall promenade with continuous ocean breezes',
			'Heartwarming symbol of municipal dedication, unity, and genuine Waray affection'
		],
		gallery: [
			{
				src: '/tourist-spots-web/heart-handshape-marker/_MG_1777_JPG.webp',
				title: 'Heart Handshape by the Sea',
				caption: 'The white sculptural hands forming a heart against the Leyte Gulf sky'
			},
			{
				src: '/tourist-spots-web/heart-handshape-marker/_MG_1778_JPG.webp',
				title: 'Ocean Framed in Love',
				caption: 'Viewing the blue horizon and coastal waters through the heart opening'
			},
			{
				src: '/tourist-spots-web/heart-handshape-marker/_MG_1779_JPG.webp',
				title: 'Seaside Embankment Setting',
				caption: 'The monument situated directly along the protective sea wall promenade'
			},
			{
				src: '/tourist-spots-web/heart-handshape-marker/_MG_1780_JPG.webp',
				title: 'Coastal Perspective',
				caption: 'Sweeping coastal coastline visible behind the artistic sculpture'
			},
			{
				src: '/tourist-spots-web/heart-handshape-marker/_MG_1782_JPG.webp',
				title: 'Promenade Pathway',
				caption: 'Paved seaside walkway welcoming evening visitors and romantic strolls'
			},
			{
				src: '/tourist-spots-web/heart-handshape-marker/_MG_1784_JPG.webp',
				title: 'Sunset Silhouette',
				caption: 'The sculpture silhouetted against the radiant afternoon sun'
			},
			{
				src: '/tourist-spots-web/heart-handshape-marker/_MG_1787_JPG.webp',
				title: 'Photo-Op Perspective',
				caption: 'Frontal composition perfect for keepsake visitor travel photos'
			}
		]
	},
	{
		id: 'pasaka-festival',
		group: 'Faith and heritage',
		name: 'Pasaka Festival',
		line: 'Leyte’s grandest August spectacle—an explosion of vibrant street dance, thundering drums, and thanksgiving',
		view: { photo: 'pasaka', x: 0.5, y: 0.5 },
		story:
			'Every August 15, Tanauan bursts into radiant color, thundering percussion, and contagious joy during the Pasaka Festival—the municipality’s grandest annual socio-cultural and religious celebration. Derived from the Waray word for “assumption,” Pasaka is a vibrant thanksgiving to patroness Nuestra Señora de la Asunción. Featuring hundreds of costumed street dancers, dynamic brass bands, and deep Waray hospitality, it is an essential cultural immersion for every traveler in the Philippines.',
		where: 'Tanauan Civic Center, Public Plaza & Major Poblacion Streets, Tanauan, Leyte 6502',
		there:
			'Grand street dancing parade winds through Real Street (National Highway) and Poblacion avenues, culminating in the magnificent Grand Ritual Showdown at the Tanauan Civic Center and Freedom Park.',
		map: 'https://www.google.com/maps/search/?api=1&query=Tanauan+Civic+Center+Tanauan+Leyte',
		doing: 'Live Street Dancing, Fluvial Processions, Drumlines & Town Fiesta Feasting',
		when: 'Annual Celebration Every August 15 (Feast Day of Our Lady of the Assumption)',
		cost: 'Free Public Spectacle across the Municipality',
		tip: 'Book your accommodations weeks in advance for August 15, and arrive early at the Tanauan Civic Center for a grandstand seat at the main competition.',
		love: [
			'Spectacular street dance parade and grand ritual showdown featuring passionate barangay contingents',
			'Intricate hand-crafted costumes and choreography honoring agriculture, coastal fishing, and Waray folklore',
			'Solemn pontifical mass and grand Marian procession uniting thousands of devotees across the province',
			'Municipality-wide fiesta feasting with open-door Waray hospitality, native lechon, and musical festivities'
		],
		link: '/Tourism/Pasaka Festival',
		gallery: [
			{
				src: '/Tourism/pasaka/pasaka-hero.webp',
				title: 'Pasaka dancers',
				caption: 'Dancers carrying the festival name'
			},
			{
				src: '/Tourism/pasaka/pasaka.jpg',
				title: 'Festival costumes',
				caption: 'Costumes from the festival parade'
			}
		]
	}
];
export const groups = [
	'The coast',
	'Faith and heritage',
	'Around the plaza',
	'Monuments',
	'A place to stay'
];
