// Every service in the Citizen's Charter, gathered from the office pages in
// src/routes/(app)/citizens-charter. When a fee, time or paper changes, change it in both places.
// `name`, `time`, `fee` and `words` are short versions for searching; the rest is the charter's wording.
export const offices = [
	{
		slug: 'civil-registrar',
		name: 'Civil Registrar',
		place: 'Office of the Municipal Civil Registrar, Tanauan, Leyte'
	},
	{ slug: 'health', name: 'Health', place: 'Municipal Health Office, Tanauan, Leyte' },
	{
		slug: 'agriculture',
		name: 'Agriculture',
		place: 'Second Floor, Tanauan Town Hall, 888 Real Street, Tanauan, Leyte'
	},
	{
		slug: 'business-permit',
		name: 'Business Permit',
		place:
			'Business Permit and Licensing Section (BPLS), Ground Floor, Municipal Town Hall, Real St., Tanauan, Leyte'
	},
	{
		slug: 'accounting',
		name: 'Accounting',
		place:
			'Municipal Accounting Office, 2nd Floor, Presidencia Building, Tanauan Town Hall, Tanauan, Leyte'
	},
	{
		slug: 'peso',
		name: 'PESO',
		place:
			'Public Employment Service Office (PESO), Ground Floor, Tanauan Town Hall, 888 Real Street, Tanauan, Leyte'
	},
	{
		slug: 'social-welfare',
		name: 'Social Welfare',
		place: 'Municipal Social Welfare & Development Office, Tanauan, Leyte'
	},
	{
		slug: 'sanggunian',
		name: 'Sanggunian',
		place:
			'Office of the Sangguniang Bayan, Second Floor, Tanauan Presidencia Building, 888 Real Street, Tanauan, Leyte'
	},
	{
		slug: 'environment',
		name: 'Environment',
		place: 'Ground Floor, Tanauan Presidencia Hall, 888 Real Street, Tanauan, Leyte'
	},
	{
		slug: 'budget',
		name: 'Budget',
		place: 'Office of the Municipal Budget Officer, Tanauan, Leyte'
	},
	{
		slug: 'planning',
		name: 'Planning',
		place: 'Ground Floor, Presidencia Town Hall, 888 Real Street, Tanauan, Leyte'
	},
	{
		slug: 'hr',
		name: 'Human Resources',
		place:
			'Human Resource Management Office, Ground Floor, Tanauan Town Hall, 888 Real Street, Tanauan, Leyte'
	},
	{
		slug: 'engineering',
		name: 'Engineering',
		place: 'Office of the Municipal Engineer, Tanauan, Leyte'
	},
	{
		slug: 'assessor',
		name: 'Assessor',
		place: "Office of the Municipal Assessor's Office, Tanauan, Leyte"
	},
	{ slug: 'treasurer', name: 'Treasurer', place: "Municipal Treasurer's Office, Tanauan, Leyte" },
	{
		slug: 'ABATTOIR',
		name: 'Slaughterhouse',
		place: 'Office of the Municipal Abattoir, Tanauan, Leyte'
	},
	{ slug: 'market', name: 'Market Office', place: 'Municipal Market Office, Tanauan, Leyte' },
	{
		slug: 'gso',
		name: 'General Services',
		place: 'General Services Office, Ground Floor, Tanauan Municipal Hall, Leyte'
	}
];
export const services = [
	{
		id: 'civil-registrar-register-a-birth-marriage-or-death',
		name: 'Register a birth, marriage or death',
		title: 'Timely Registration of Vital Events (Birth, Marriage, Death)',
		office: 'civil-registrar',
		groups: ['family'],
		time: 'Same day',
		fee: 'Set by the revenue code',
		words: 'newborn baby born wedding kasal kapanganakan patay late',
		about:
			'Register vital events (birth, marriage, death) within the prescribed statutory period and receive the owner’s copy of registered documents.',
		papers: [
			{
				text: 'Certificate of Live Birth (COLB) duly signed by attending physician or midwife (for births)'
			},
			{
				text: 'Certificate of Marriage (COM) signed by solemnizing officer and contracting parties (for marriages)'
			},
			{
				text: 'Certificate of Death (COD) signed by attending physician or Municipal Health Officer (for deaths)'
			},
			{ text: 'Valid government-issued ID of the informant or contracting parties' }
		],
		steps: [
			{
				you: 'Proceed to the MCR office, verbalize requests, provide needed information and documents.'
			},
			{
				you: 'Review the prepared civil registry form and let signatories affix their signatures.'
			},
			{
				you: 'Proceed to the treasurer’s office to pay the required fees.',
				at: "Treasurer's Office"
			},
			{ you: 'Claim owner’s copy of registered documents of vital events.' }
		],
		fullTime: 'Same day / Within statutory period',
		fullFee: 'As prescribed by Municipal Revenue Code',
		by: 'Office of the Municipal Civil Registrar / Municipal Treasury Office'
	},
	{
		id: 'civil-registrar-late-registration-of-a-birth-marriage-or-death',
		name: 'Late registration of a birth, marriage or death',
		title: 'Late Registration of Vital Events (Birth, Marriage, Death)',
		office: 'civil-registrar',
		groups: ['family'],
		time: '10-day posting',
		fee: '₱50 to ₱150',
		words: 'delayed kapanganakan kasal patay',
		about:
			'Delayed filing and registration of vital events beyond the statutory period. Subject to mandatory 10-day legal posting period before release. Must submit 2 xerox copies of each document.',
		papers: [
			{
				text: 'Requirements for Late Registration of Birth (2 xerox copies each): PSA Negative Result (No Record of Birth), Baptismal Certification, Bakuna Record (for children ages 0-5), School Records (Certification / Form 137 / TOR / Diploma), Marriage Certificate of Parents, At least 2 Livebirths of Siblings, Voter’s Certification, Philippine National ID / PhilSys Verification Slip, 2 pcs 2x2 picture with white background, Brgy. Certification, Joint Affidavit of Two Disinterested Persons (with xerox copy of valid ID of witnesses).'
			},
			{
				text: 'Requirements for Late Registration of Marriage (2 xerox copies each): PSA Negative Result (No Record of Marriage), CENOMAR (for both contracting parties), Affidavit of Two Dis-interested Persons (with xerox copy of valid ID of witnesses), Birth certificates of any children born to the couple showing parents’ marriage details, Photocopy of valid government-issued IDs of the couple.'
			},
			{
				text: 'Requirements for Late Registration of Death (2 xerox copies each): PSA Negative Result (No Record of Death), Burial Certificate, Affidavit of Two Dis-interested Persons (with xerox copy of valid ID of witnesses), Photocopy of valid government-issued IDs of the deceased and informant.'
			}
		],
		steps: [
			{ you: 'Proceed to the MCR office to verbalize the request.' },
			{
				you: 'Secure and submit the needed requirements (must submit 2 xerox copies of each document).'
			},
			{
				you: 'Review the filled out civil registry forms and let signatories affix their signatures.'
			},
			{
				you: 'Proceed to the treasurer’s office to pay the required fees.',
				at: "Treasurer's Office"
			},
			{
				you: 'Claim the owner’s copy of late registered documents (Note: released only after the required 10-day posting period).'
			}
		],
		fullTime: '10-Day Mandatory Legal Posting Period Required',
		fullFee: '₱50 – 150.00 (depending on event & affidavit notarization)',
		by: 'Office of the Municipal Civil Registrar / Municipal Treasury Office'
	},
	{
		id: 'civil-registrar-marriage-license',
		name: 'Marriage license',
		title: 'Application for Marriage License',
		office: 'civil-registrar',
		groups: ['family'],
		time: '10-day posting',
		fee: '₱150 plus others',
		words: 'wedding kasal married',
		about:
			'Filing separate sworn applications for marriage license before contracting marriage. Subject to mandatory 10-day legal posting period before release. Must submit 2 xerox copies of each document.',
		papers: [
			{
				text: 'Core Requirements (2 xerox copies each): CENOMAR (Certificate of No Marriage), PSA/Local Live Birth, Brgy. Residency, Photocopy of valid government-issued IDs, Parental Consent for 18 up to below 21 years of age, Parental Advice for 21 up to 25 years of age.'
			},
			{
				text: 'Additional if one of the couple is a Foreigner: Certificate of Legal Capacity / No Legal Impediment to Contract Marriage issued by the foreigner’s embassy or consulate, Divorce Decree / Annulment / Death Certificate of former spouse (if previously married). Documents not in English must be translated.'
			}
		],
		steps: [
			{ you: 'Applicants proceed to the MCR office and verbally state their request.' },
			{
				you: 'Secure and submit required documents (must submit 2 xerox copies of each document).'
			},
			{
				you: 'If requirements are complete and applicants are qualified, proceed to the treasurer’s office to pay the required fees.',
				at: "Treasurer's Office"
			},
			{
				you: 'Present the required documents to the MSWD office for pre-marriage counseling.',
				at: 'Social Welfare Office'
			},
			{
				you: 'Submit the complete requirements, including the pre-marriage counseling certificate, to the MCR office for posting of the marriage application.'
			},
			{
				you: 'Claim Marriage License at the MCR office after posting (released strictly after the 10-day posting period).'
			}
		],
		fullTime: '10-Day Mandatory Legal Posting Period Required',
		fullFee: '₱150 (plus pre-marriage counseling / statutory fees)',
		by: 'Office of the Municipal Civil Registrar / MSWDO / MTO'
	},
	{
		id: 'civil-registrar-copy-of-a-birth-marriage-or-death-certificate',
		name: 'Copy of a birth, marriage or death certificate',
		title: 'Requesting of Certified True Copies of Certificate of Birth, Marriage, Death',
		office: 'civil-registrar',
		groups: ['family'],
		time: '30 to 45 minutes',
		fee: '₱80 a copy',
		words: 'psa nso ctc birth certificate kapanganakan',
		about:
			'Archival search, verification, and issuance of certified true copies of birth, marriage, and death certificates from municipal archives.',
		papers: [
			{ text: 'Valid government-issued ID of the requesting person.' },
			{
				text: 'Proof of relationship or authorization (when the requester is not the document owner or is requesting on behalf of another person): Authorization Letter, Valid IDs of document owner and authorized representative, Special Power of Attorney (SPA) when applicable.'
			},
			{
				text: 'For representatives: Valid government-issued ID of both the representative and the person whose record is being requested.'
			}
		],
		steps: [
			{ you: 'Proceed to the MCR office and verbalize the request.' },
			{
				you: 'If the requested document is available, present a valid government-issued ID and other required supporting documents, if any.'
			},
			{
				you: 'Proceed to the treasurer’s office to pay the required fees.',
				at: "Treasurer's Office"
			},
			{ you: 'Wait for the processing time and claim your copy from the MCR staff.' }
		],
		fullTime: '30 to 45 minutes (same-day release)',
		fullFee: '₱80 per certified true copy',
		by: 'Office of the Municipal Civil Registrar / Municipal Treasury Office'
	},
	{
		id: 'civil-registrar-correct-a-birth-marriage-or-death-record',
		name: 'Correct a birth, marriage or death record',
		title: 'Filing of Petitions for Clerical Error R.A. 9048 & R.A. 10172',
		office: 'civil-registrar',
		groups: ['family'],
		time: '10 days, then 2 to 6 months',
		fee: '₱1,000 to ₱3,000',
		words: 'wrong name spelling clerical error change first name sex birthday',
		about:
			'Administrative proceedings for correction of clerical/typographical errors, change of first name, gender, or date of birth without need of a judicial court order. Subject to 10-day consecutive posting on bulletin board and OCRG Manila approval (takes 2 to 6 months). Must submit 2 xerox copies of each document.',
		papers: [
			{
				text: 'Correction of Clerical Error (RA 9048) [2 xerox copies each]: PSA & Local COLB of Child, Baptismal Certificate, Marriage Certificate of Parents (if applicable), Marriage Certificate of Petitioner (if applicable), Voter’s Certification, School Records, Certificate of Employment / Service Record, Valid Government-Issued IDs, Any other supporting documents, Certificate of Indigency (if applicable).'
			},
			{
				text: 'Change of First Name (RA 9048) [2 xerox copies each]: PSA & Local COLB of Child, Baptismal Certificate, Marriage Certificate (if applicable), Voter’s Certification, School Records, Police & NBI Clearance, Service Record / Affidavit of Non-Employment, Newspaper Publication, Valid Government-Issued IDs, Any other supporting documents, Certificate of Indigency (if applicable).'
			},
			{
				text: 'Change of Gender (RA 10172) [2 xerox copies each]: PSA & Local COLB of Child, Baptismal Certificate, Marriage Certificate (if applicable), Voter’s Certification, School Records, Police & NBI Clearance, Service Record / Affidavit of Non-Employment, Medical Certificate from Government Physician, Ultrasound Result, Affidavit of No Medical Record of Birth, Newspaper Publication, Valid Government-Issued IDs, Any other supporting documents, Certificate of Indigency (if applicable).'
			},
			{
				text: 'Change of Day & Month of Birth (RA 10172) [2 xerox copies each]: PSA & Local COLB of Child, Baptismal Certificate, Marriage Certificate (if applicable), Voter’s Certification, School Records, Police & NBI Clearance, Service Record / Affidavit of Non-Employment, Newspaper Publication, Valid Government-Issued IDs, Any other supporting documents, Certificate of Indigency (if applicable).'
			}
		],
		steps: [
			{ you: 'Proceed to the MCR office and verbalize the request.' },
			{ you: 'Present the documents for initial interview and assessment.' },
			{
				you: 'Go to the cashier at the treasurer’s office to pay the required filing fee, get the official receipt and present it to the MCR staff.',
				at: "Treasurer's Office"
			},
			{
				you: 'The MCR office will post a notice of the petition on their bulletin board for ten (10) consecutive days.'
			},
			{
				you: 'After the ten (10) days posting, the petitioner must return to the MCR office to sign the formal verified petition.'
			},
			{
				you: 'The MCR office forwards the validated petition to the Office of the Civil Registrar General (OCRG) in Manila for final approval, which takes two to six months.'
			},
			{
				you: 'Once approved and affirmed by the CRG, the MCR office will update the petitioner to get the Certificate of Finality from the office to request the updated/annotated document from the Philippine Statistics Authority (PSA).'
			}
		],
		fullTime: '10-Day Posting + 2 to 6 Months OCRG Manila Final Approval',
		fullFee:
			'RA 9048 Clerical: ₱1,000 | RA 9048 First Name: ₱3,000 | RA 10172: ₱3,000 (plus publication / indigent fee exemptions)',
		by: 'Office of the Municipal Civil Registrar / OCRG PSA Manila'
	},
	{
		id: 'health-sanitary-permit',
		name: 'Sanitary permit',
		title: 'Issuance of Sanitary Permit',
		office: 'health',
		groups: ['business', 'health'],
		time: '10 to 12 minutes',
		fee: 'Ask the office',
		words: 'food store restaurant',
		about: 'Issue sanitary permit for businesses after document validation.',
		papers: [{ text: 'Accomplished Business Permit Application Form' }],
		steps: [
			{
				you: 'Secure and fill out the Business Permit Application Form completely and attach the needed requirements'
			},
			{ you: 'If documents are in order, Sanitary Permit for signature of MHO' },
			{ you: 'Receive the signed document' }
		],
		fullTime: '10-12 minutes',
		by: 'Victorino Salubon / Elmer Ripalda / Jennifer B. Artogue / Dr. Arlene Santo',
		anchor: 'sanitary_permit'
	},
	{
		id: 'health-health-certificate-or-health-card',
		name: 'Health certificate or health card',
		title: 'Issuance of Health Certificate / Health Card',
		office: 'health',
		groups: ['health', 'business', 'work'],
		time: '15 to 20 minutes',
		fee: 'Ask the office',
		words: 'food handler xray',
		about: 'Provide health certificate/card after document and lab validation.',
		papers: [
			{ text: 'Accomplished Business Permit Application Form' },
			{ text: 'Laboratory work-up result (Chest X-ray, Fecalysis)' }
		],
		steps: [
			{ you: 'Secure and fill out Business Permit Application Form' },
			{ you: 'Submit laboratory results' },
			{ you: 'Receive the signed health certificate/card' }
		],
		fullTime: '15-20 minutes',
		by: 'Victorino Salubon / Elmer Ripalda / Jennifer B. Artogue / Dr. Arlene Santo',
		anchor: 'health_certificate'
	},
	{
		id: 'health-sanitation-complaint',
		name: 'Sanitation complaint',
		title: 'Respond to Complaints on Environmental Sanitation',
		office: 'health',
		groups: ['health', 'place'],
		time: '1 working day',
		fee: 'Ask the office',
		words: 'dirty smell report reklamo',
		about: 'Receive, verify, inspect, and provide recommendations for complaints.',
		papers: [{ text: 'Formal Letter of Complaint' }],
		steps: [
			{ you: 'Submit Complaint Letter to MHO' },
			{ you: 'Courtesy call to Brgy. Chairman and ocular inspection' },
			{ you: 'Make inspection report and provide recommendations' },
			{ you: 'Complainant to ask update from Brgy. Officials' }
		],
		fullTime: '1 working day',
		by: 'Victorino Salubon / Elmer Ripalda / Jennifer B. Artogue / Dr. Arlene Santo',
		anchor: 'complaints_sanitation'
	},
	{
		id: 'health-chlorine-granules',
		name: 'Chlorine granules',
		title: 'Issuance of Chlorine Granules',
		office: 'health',
		groups: ['health'],
		time: '10 minutes',
		fee: 'Ask the office',
		words: 'clean water well',
		about: 'Provide chlorine for water disinfection after logbook entry.',
		papers: [{ text: 'Dispensary logbook entry' }],
		steps: [
			{ you: 'Fill out required information on the dispensary logbook' },
			{ you: 'Receive instructions on proper utilization of chlorine' }
		],
		fullTime: '10 minutes',
		by: 'Victorino Salubon / Elmer Ripalda / Jennifer B. Artogue',
		anchor: 'chlorine'
	},
	{
		id: 'health-dental-services',
		name: 'Dental services',
		title: 'Dental Services',
		office: 'health',
		groups: ['health'],
		time: 'Depends on the case',
		fee: '₱50 a tooth',
		words: 'dentist tooth ngipon bunot',
		about: 'Provide dental care, extraction, and issue Dental Health Certificate.',
		papers: [
			{ text: 'Updated Brgy. Health Certificate' },
			{ text: 'Individual Patient Treatment Record Form' }
		],
		steps: [
			{ you: 'Enlist name and contact number for appointment' },
			{ you: 'Submit requirements and pay corresponding fee' },
			{ you: 'Oral examination / extraction' },
			{ you: 'Request Dental Health Certificate if needed' }
		],
		fullTime: 'Depends on client’s case',
		fullFee: '₱50/tooth, ₱80 Dental Health Certificate',
		by: 'Evangelina Go / Dr. Karen Mae Leones / Miracelo Vertudes / Ma. Clenia Pilola',
		anchor: 'dental_services'
	},
	{
		id: 'agriculture-register-as-a-farmer-rsbsa',
		name: 'Register as a farmer (RSBSA)',
		title: 'Registry System for Basic Sectors in Agriculture (RSBSA) Registration',
		office: 'agriculture',
		groups: ['farm'],
		time: '10 minutes',
		fee: 'Free',
		words: 'farmer id parag-uma',
		about:
			'Reliable source of data to be used as reference in implementing various programs and evaluating policies of the DA.',
		papers: [
			{ text: 'Barangay Certification indicating land area and location (Barangay)' },
			{ text: 'RSBSA form (Properly filled-out) (Municipal Agriculture Office)' }
		],
		steps: [
			{
				you: 'Secure RSBSA form from Agriculture Office',
				office: 'Office staff gives instructions on filling-out the form'
			},
			{
				you: 'Submit the accomplished form',
				office: 'Office staff checks the form and assigns reference/control number'
			}
		],
		fullTime: '5 + 5 minutes',
		who: 'Farmers',
		kind: 'Simple, G2C – Government to Citizens',
		by: 'Office staff',
		anchor: 'rsbsa_registration'
	},
	{
		id: 'agriculture-rice-seeds',
		name: 'Rice seeds',
		title: 'Rice Seed Distribution',
		office: 'agriculture',
		groups: ['farm'],
		time: '8 minutes',
		fee: 'Free',
		words: 'binhi palay',
		about:
			'Program to subsidize rice farmers and increase yields. Technicians monitor planting and production.',
		papers: [
			{ text: 'RSBSA Reference/Control number (Municipal Agriculture Office)' },
			{ text: 'Other documents required per program (which office requiring the documents)' }
		],
		steps: [
			{
				you: 'Present the RSBSA Ref./Control No.',
				office: 'Staff checks name in master list and takes picture (for hybrid)'
			}
		],
		fullTime: '8 minutes',
		who: 'Farmers',
		kind: 'Simple, G2C – Government to Citizens',
		by: 'Office staff in charge for rice',
		anchor: 'rice_seed_distribution'
	},
	{
		id: 'agriculture-vegetable-seeds',
		name: 'Vegetable seeds',
		title: 'Vegetable Seed Distribution',
		office: 'agriculture',
		groups: ['farm'],
		time: '8 minutes',
		fee: 'Free',
		words: 'binhi utanon garden',
		about: 'Program to subsidize high-value crops farmers and increase production.',
		papers: [
			{ text: 'RSBSA Reference/Control number (Municipal Agriculture Office)' },
			{ text: 'Other documents required per program (which office requiring the documents)' }
		],
		steps: [
			{
				you: 'Present the RSBSA Ref./Control No.',
				office: 'Staff checks name in master list and distributes seeds'
			}
		],
		fullTime: '8 minutes',
		who: 'Farmers',
		kind: 'Simple, G2C – Government to Citizens',
		by: 'Office staff in charge for vegetables',
		anchor: 'vegetable_seed_distribution'
	},
	{
		id: 'agriculture-borrow-farm-machinery',
		name: 'Borrow farm machinery',
		title: 'Farm Machinery(ies)/Equipment',
		office: 'agriculture',
		groups: ['farm'],
		time: '15 minutes',
		fee: 'Free',
		words: 'tractor equipment',
		about: 'Provides mechanization to help farmers defray rental fees and boost crop yields.',
		papers: [{ text: 'Letter request to the LCE (Client to make)' }],
		steps: [
			{
				you: 'Submit letter request to Mayor’s Office',
				office: 'If approved, forwarded to Municipal Agriculturist for schedule',
				at: "Mayor's Office"
			},
			{
				you: 'Return borrowed farm machinery/equipment',
				office: 'Staff checks returned items at motor pool'
			}
		],
		fullTime: '5 + 10 minutes',
		who: 'Farmers',
		kind: 'Simple, G2C – Government to Citizens',
		by: 'Office staff assigned to Farm Machineries',
		anchor: 'farm_machinery'
	},
	{
		id: 'agriculture-animal-medicines-or-vaccines',
		name: 'Animal medicines or vaccines',
		title: 'Medicines or Vaccines',
		office: 'agriculture',
		groups: ['farm'],
		time: '5 minutes',
		fee: 'Free',
		words: 'pig dog cow veterinary rabies',
		about:
			'Helps farmers and households prevent deadly diseases in cattle and domesticated animals.',
		papers: [{ text: 'RSBSA number (provided by requesting party)' }],
		steps: [
			{
				you: 'Provide RSBSA number and verbally request',
				office: 'Staff looks up name in masterlist'
			}
		],
		fullTime: '5 minutes',
		who: 'Farmers and households',
		kind: 'Simple, G2C – Government to Citizens',
		by: 'Office staff assigned for livestock',
		anchor: 'livestock_medicines'
	},
	{
		id: 'agriculture-livestock-dispersal',
		name: 'Livestock dispersal',
		title: 'Livestock Dispersal',
		office: 'agriculture',
		groups: ['farm'],
		time: '15 minutes',
		fee: 'Free',
		words: 'pig cow goat carabao animals',
		about: 'Provides input assistance to qualified farmers to improve income and livelihood.',
		papers: [
			{ text: 'Letter request to LCE (Requesting party to make)' },
			{ text: 'RSBSA number (provided by requesting party)' },
			{ text: 'ID (provided by requesting party)' },
			{ text: 'Other documents as required (respective offices)' }
		],
		steps: [
			{
				you: 'Submit letter of intent to Mayor',
				office: 'Staff forwards approved letter to Municipal Agriculturist',
				at: "Mayor's Office"
			},
			{
				you: 'Present RSBSA number and fill-out contract/documents',
				office: 'Staff checks masterlist and verifies documents'
			}
		],
		fullTime: '5 + 10 minutes',
		who: 'Farmers',
		kind: 'Simple, G2C – Government to Citizens',
		by: 'Office staff assigned for livestock',
		anchor: 'livestock_dispersal'
	},
	{
		id: 'agriculture-register-as-a-farmer-or-fisher-rsbsa-or-nfrs',
		name: 'Register as a farmer or fisher (RSBSA or NFRS)',
		title: 'RSBSA/NFRS Registration',
		office: 'agriculture',
		groups: ['farm'],
		time: '15 minutes',
		fee: 'Free',
		words: 'fisherfolk parangisda',
		about:
			'Reliable data source for implementing programs and evaluating DA policies for fisherfolks.',
		papers: [{ text: 'Registration form (Municipal Agriculture Office)' }],
		steps: [
			{
				you: 'Fill-out form and submit to Agri. Technician',
				office: 'Staff checks completeness and provides reference/control number'
			}
		],
		fullTime: '15 minutes',
		who: 'Fisherfolks',
		kind: 'Simple, G2C – Government to Citizens',
		by: 'Office staff assigned for fisheries',
		anchor: 'fisheries_rsbsa'
	},
	{
		id: 'agriculture-boat-registration-3-tons-and-below',
		name: 'Boat registration (3 tons and below)',
		title: 'Boat Registration (3 Tonners and Below)',
		office: 'agriculture',
		groups: ['farm'],
		time: 'Half a day',
		fee: 'Free',
		words: 'bangka fishing motorized',
		about:
			'Registers municipal fishing vessels to prove legality of ownership and for program reference.',
		papers: [
			{ text: 'Letter request (client to make)' },
			{ text: 'Picture of boat (provided by requesting party)' },
			{ text: 'Owner ID (provided by requesting party)' },
			{ text: 'Other required documents (respective offices)' }
		],
		steps: [
			{
				you: 'Submit letter request to Agri. Technician',
				office: 'Technician measures boat and forwards approved letter'
			},
			{
				you: 'Fill-out necessary documents',
				office: 'Staff checks completeness and registers boat in database'
			}
		],
		fullTime: 'Half day + 10 minutes',
		who: 'Fisherfolks',
		kind: 'Simple, G2C – Government to Citizens',
		by: 'Office staff assigned for fisheries',
		anchor: 'boat_registration'
	},
	{
		id: 'agriculture-fingerlings-for-fishponds',
		name: 'Fingerlings for fishponds',
		title: 'Fingerlings Dispersal',
		office: 'agriculture',
		groups: ['farm'],
		time: 'About 3 weeks',
		fee: 'Free',
		words: 'tilapia bangus fish',
		about:
			'Disperses free fingerlings to qualified beneficiaries with BFAR cooperation to improve fisherfolks’ income.',
		papers: [
			{ text: 'RSBSA/NFRS number (Municipal Agriculture Office)' },
			{ text: 'Request form (Municipal Agriculture Office)' },
			{ text: 'ID of requesting party (provided by requesting party)' }
		],
		steps: [
			{
				you: 'Present RSBSA/NFRS number and fill-out request form',
				office: 'Staff schedules site inspection'
			},
			{ you: 'Wait for approval', office: 'Staff prepares endorsement to BFAR' },
			{ you: 'Claim fingerlings', office: 'Staff conducts briefing and disperses fingerlings' }
		],
		fullTime: '1 day + 3 weeks + 1 hour',
		who: 'Fisherfolks',
		kind: 'Simple, G2C – Government to Citizens',
		by: 'Office staff assigned for fisheries',
		anchor: 'fingerlings_dispersal'
	},
	{
		id: 'agriculture-help-registering-an-association',
		name: 'Help registering an association',
		title: 'Assistance on Registration of Associations',
		office: 'agriculture',
		groups: ['farm', 'work'],
		time: 'About 1 day',
		fee: 'Free',
		words: 'cooperative group dole cda',
		about:
			'Helps associations/members gain access to information, capital, technology, and promote production/income.',
		papers: [
			{ text: 'Letter request (requesting party to make)' },
			{ text: 'Community Tax Certificate (Municipal Treasurer’s Office)' },
			{ text: 'Other notarized documents (respective offices)' }
		],
		steps: [
			{
				you: 'Submit letter request',
				office: 'Staff schedules and conducts meeting with association'
			},
			{ you: 'Fill-out necessary documents', office: 'Staff advises submission to DOLE/CDA' }
		],
		fullTime: '1 day + 20 minutes',
		who: 'Farmers/Fisherfolks/Livelihood Associations',
		kind: 'Simple, G2C – Government to Citizens',
		by: 'Office staff assigned to IDS',
		anchor: 'association_registration'
	},
	{
		id: 'agriculture-livelihood-assistance',
		name: 'Livelihood assistance',
		title: 'Livelihood Assistance',
		office: 'agriculture',
		groups: ['farm', 'work'],
		time: 'About 2 days',
		fee: 'Free',
		words: 'capital hanapbuhay',
		about:
			'Helps associations/organizations access livelihood programs to enhance community capacity and address poverty issues.',
		papers: [
			{ text: 'Letter request (requesting party to make)' },
			{ text: 'Community Tax Certificate (Municipal Treasurer’s Office)' },
			{ text: 'IDs of beneficiaries' },
			{ text: 'Financial Statement of assoc./org.' },
			{ text: 'Business permit if necessary' },
			{ text: 'Other documents as needed' }
		],
		steps: [
			{
				you: 'Submit letter request to Mayor',
				office: 'Staff informs association if approved',
				at: "Mayor's Office"
			},
			{
				you: 'Wait for release',
				office: 'Staff evaluates beneficiaries, prepares documents, and releases assistance'
			}
		],
		fullTime: '10 minutes + 2 days',
		who: 'Farmers/Fisherfolks/Livelihood Associations',
		kind: 'Simple, G2C – Government to Citizens',
		by: 'Office staff assigned to IDS',
		anchor: 'livelihood_assistance'
	},
	{
		id: 'business-permit-business-permit-new-or-renewal',
		name: 'Business permit, new or renewal',
		title: 'Application for New / Renewal of Business Permits and Licenses',
		office: 'business-permit',
		groups: ['business'],
		time: 'About 16 minutes',
		fee: 'See the order of payment',
		words: "mayor's permit license store sari-sari negosyo",
		about:
			'Ensures all businesses are registered, pay taxes/fees, and operate legally. Permit renewal is annual.',
		papers: [
			{ text: 'Unified Application Form (BPLO / Downloadable)' },
			{ text: 'Barangay Business Clearance' },
			{ text: 'Cedula (Community Tax Certificate)' },
			{ text: 'Sanitary Permit / Health Card (MHO/RHU)' },
			{ text: 'Occupancy Permit (if new building)' },
			{ text: 'Contract of Lease (if renting)' },
			{ text: 'Fire Safety Certificate (BFP)' },
			{ text: 'National Police Clearance' },
			{ text: 'Certificate of Registration (DTI/SEC)' },
			{ text: 'CCTV Certification (Starting 2026)' },
			{ text: 'Environmental Certification (Starting 2026, MENRO Tanauan)' }
		],
		steps: [
			{ you: 'Submit Unified Application Form and requirements' },
			{ you: 'Pay fees at the Municipal Treasurer Office (MTO)', at: "Treasurer's Office" },
			{ you: 'Claim the Business Permit' }
		],
		fullTime: 'Varies: 10 minutes–5 minutes–1 minute per step',
		fullFee: 'Refer to Tax Order of Payment',
		by: 'Eboy, Claudette, Jhake, Ben, Rodele',
		anchor: 'new_renewal_permits'
	},
	{
		id: 'business-permit-close-a-business',
		name: 'Close a business',
		title: 'Application for Retirement / Closure of Business',
		office: 'business-permit',
		groups: ['business'],
		time: 'About 8 minutes',
		fee: 'Based on past payments',
		words: 'retire closure stop',
		about:
			'Surrender current business permit, submit sworn statement and gross sales, pay required taxes/fees, and receive retirement certification.',
		papers: [
			{ text: 'Barangay Certification as to Existing/Non-Existing Business' },
			{ text: 'Letter of Intent indicating reason & date of retirement' },
			{ text: 'Original Mayor’s Permit' },
			{ text: 'Sworn Statement of Gross Receipts' },
			{ text: 'Book of Accounts or ITR' },
			{ text: 'Board Resolution (Corporation) / Members Resolution (Cooperative)' },
			{ text: 'Duly Notarized Special Power of Attorney (if representative files)' }
		],
		steps: [
			{ you: 'File application form and submit required documents' },
			{ you: 'Pay fees at MTO and submit OR to BPLS', at: "Treasurer's Office" },
			{ you: 'Claim the Certification' }
		],
		fullTime: '3 + 3 + 2 minutes per steps',
		fullFee: 'Percentage of total paid on business',
		by: 'BPLO Designate',
		anchor: 'retirement_closure'
	},
	{
		id: 'business-permit-copy-of-a-business-permit',
		name: 'Copy of a business permit',
		title: 'Application for Certified True Copy (CTC)',
		office: 'business-permit',
		groups: ['business'],
		time: 'About 21 minutes',
		fee: '₱80 a document',
		words: 'certified true copy ctc',
		about: 'Issue certified photocopies of business permits or related documents after payment.',
		papers: [
			{ text: 'Original and Xerox Copy of Document' },
			{ text: 'Duly Notarized SPA if filed by representative' }
		],
		steps: [
			{ you: 'Submit documents to BPLS' },
			{ you: 'Pay fees at MTO (₱80)', at: "Treasurer's Office" },
			{ you: 'Claim the Certified True Copy' }
		],
		fullTime: '20 minutes + 1 minute per step',
		fullFee: '₱80 per document',
		by: 'BPLS Staff and BPLO Designate',
		anchor: 'certified_true_copy'
	},
	{
		id: 'business-permit-move-a-business-to-a-new-location',
		name: 'Move a business to a new location',
		title: 'Application for Certification of Transfer of Location',
		office: 'business-permit',
		groups: ['business'],
		time: 'About 21 minutes',
		fee: '₱80',
		words: 'transfer address',
		about: 'Certifies transfer of business location after payment.',
		papers: [
			{ text: 'Letter Request Indicating New Location' },
			{ text: 'Original Business Permit (Reference)' },
			{ text: 'Xerox Copy of Business Permit' },
			{ text: 'Barangay Certification (New Location)' },
			{ text: 'Duly Notarized SPA if filed by representative' }
		],
		steps: [
			{ you: 'Submit Letter Request and requirements' },
			{ you: 'Pay fees at MTO (₱80)', at: "Treasurer's Office" },
			{ you: 'Claim the Certification' }
		],
		fullTime: '20 minutes + 1 minute per step',
		fullFee: '₱80',
		by: 'BPLS Staff and BPLO Designate',
		anchor: 'transfer_location'
	},
	{
		id: 'business-permit-change-the-owner-of-a-business',
		name: 'Change the owner of a business',
		title: 'Application for Change of Ownership',
		office: 'business-permit',
		groups: ['business'],
		time: 'About 21 minutes',
		fee: '₱80',
		words: 'transfer ownership',
		about: 'Process and issue certification of change of ownership after payment.',
		papers: [
			{ text: 'Letter Request indicating reason for change' },
			{ text: 'Original Business Permit' },
			{ text: 'Sworn Statement of Gross Receipts' },
			{ text: 'Board / Members Resolution' },
			{ text: 'Duly Notarized SPA if filed by representative' }
		],
		steps: [
			{ you: 'Submit Letter Request and documents' },
			{ you: 'Pay fees at MTO (₱80)', at: "Treasurer's Office" },
			{ you: 'Claim the Certification' }
		],
		fullTime: '20 minutes + 1 minute per step',
		fullFee: '₱80',
		by: 'BPLS Staff and BPLO Designate',
		anchor: 'change_ownership'
	},
	{
		id: 'business-permit-good-moral-medical-dance-permit-and-scholarship-forms',
		name: 'Good moral, medical, dance permit and scholarship forms',
		title:
			'Issuance of Forms (Good Moral, Medical Certificate, Dance Permit, Affidavit for Scholarship)',
		office: 'business-permit',
		groups: ['family', 'work'],
		time: '10 to 20 minutes',
		fee: 'Free to ₱130',
		words: 'police clearance affidavit cedula disco',
		about: 'Issue various forms and certifications for citizens after payment.',
		papers: [
			{ text: 'Barangay Certification / Clearance / Certificate of Indigency' },
			{ text: 'Punong Barangay Endorsement (Dance Permit)' },
			{ text: 'Cedula (Community Tax Certificate)' },
			{ text: 'Employment Registration (for Employment)' },
			{ text: 'Certification of No Real Property (for Affidavit)' },
			{ text: 'Police Clearance (for Good Moral Character)' }
		],
		steps: [
			{ you: 'File or pay for required documents' },
			{ you: 'Claim issued forms (Good Moral, Medical, Dance, Affidavit)' }
		],
		fullTime: '10–20 minutes depending on form',
		fullFee:
			'Good Moral ₱80, Cedula ₱50, Police Clearance ₱130, Medical ₱80, Dance ₱100, Affidavit None',
		by: 'BPLS Staff and BPLO Designate',
		anchor: 'forms_certification'
	},
	{
		id: 'accounting-payment-of-regular-operating-expenses',
		name: 'Payment of regular operating expenses',
		title: 'Processing of Payments for Regular Operating Expenses',
		office: 'accounting',
		groups: ['gov'],
		time: 'Within the day',
		fee: 'Free',
		words: 'voucher dv',
		about:
			'Upon transmittal of complete and proper documents, the Office of the Municipal Accountant issues a certification as a pre-requisite on payment for claims.',
		papers: [{ text: 'Prescribed documents by COA Circular 2012-001 per transactions.' }],
		steps: [
			{ you: 'Submit to MBO DV & OBR with complete supporting documents.' },
			{
				you: 'Review propriety and completeness of supporting documents and certify Box “A” of DV and forwards the same to the MTO.'
			},
			{
				you: 'Submit the completed documents to Municipal Treasurer’s Office for certification and issuance of check.',
				at: "Treasurer's Office"
			}
		],
		fullTime: 'Within the day (10 minutes – 24 hours depending on step)',
		by: 'Accounting Staff / Municipal Accountant',
		anchor: 'regular_expenses'
	},
	{
		id: 'accounting-payment-of-capital-expenses',
		name: 'Payment of capital expenses',
		title: 'Processing of Payments for Non-Regular / Capital Expenditures',
		office: 'accounting',
		groups: ['gov'],
		time: 'Up to 7 working days',
		fee: 'Free',
		words: 'contract project supplier',
		about:
			'Upon transmittal of complete and proper documents, the Office of the Municipal Accountant issues a certification as a pre-requisite on payment for claims.',
		papers: [{ text: 'Prescribed documents by COA Circular 2012-001 per transactions.' }],
		steps: [
			{
				you: 'BAC/MEO/Supply Office submit complete documents to Accounting for contract and transaction review.'
			},
			{
				you: 'Review completeness of documents and determine propriety, validity and legality of transaction.'
			},
			{
				you: 'Prepare DV and OBR if transaction is valid, proper and legal and is supported with complete documents and forwards the same to the Office of the Mayor.'
			},
			{ you: 'Submit to MBO DV & OBR with complete supporting documents.' },
			{
				you: 'Review propriety and completeness of supporting documents and certify Box “A” of DV and forwards the same to the MTO.'
			}
		],
		fullTime: 'Maximum of 7 working days (steps vary)',
		by: 'Accounting Staff / Municipal Accountant',
		anchor: 'non_regular_expenditures'
	},
	{
		id: 'accounting-accountant-s-advice',
		name: "Accountant's advice",
		title: 'Issuance of Accountant’s Advice',
		office: 'accounting',
		groups: ['gov'],
		time: 'Up to 1 hour',
		fee: 'Free',
		words: 'check bank',
		about: 'Issue advice certifying that checks issued are properly authorized.',
		papers: [{ text: 'Properly issued checks supported with DVs' }],
		steps: [
			{
				you: 'MTO submits properly issued checks together with the duly processed DVs to Accounting Office.'
			},
			{
				you: 'Records withholding taxes for remittances purposes, countersigns on the Accountant’s Advice and forwards the same to the Municipal Accountant.'
			},
			{ you: 'Approves JEVs and certify the Accountant’s Advice.' }
		],
		fullTime: 'Maximum 1 hour depending on volume of transactions (steps vary)',
		by: 'Accounting Clerk / Accounting Staff / Municipal Accountant',
		anchor: 'accountants_advice'
	},
	{
		id: 'accounting-certificate-of-no-outstanding-obligations',
		name: 'Certificate of no outstanding obligations',
		title: 'Issuance of Certificate of No Outstanding Obligations',
		office: 'accounting',
		groups: ['gov', 'work'],
		time: 'About 11 minutes',
		fee: '₱80',
		words: 'clearance money',
		about:
			'Upon the request of the client and after verification of records, issues certificate as to whether or not concerned client has outstanding obligation.',
		papers: [
			{
				text: 'Proof of payment and details of bidding to be participated by the requesting party.'
			}
		],
		steps: [
			{
				you: 'Pays certification fee at the MTO and present OR to Accounting Office.',
				at: "Treasurer's Office"
			},
			{ you: 'Check accounting records, prepare the certification and forward to the accountant.' },
			{ you: 'Sign the certification.' }
		],
		fullTime: 'Maximum 10 minutes (step 1), 1 minute (step 3)',
		fullFee: '₱80',
		by: 'Accounting Staff / Municipal Accountant',
		anchor: 'no_outstanding_obligation'
	},
	{
		id: 'peso-job-placement',
		name: 'Job placement',
		title: 'Employment Facilitation',
		office: 'peso',
		groups: ['work'],
		time: '1 day per step',
		fee: '₱500 to ₱1,000',
		words: 'employment recruit trabaho hire sra lra',
		about:
			'Provides labor market information, job matching, labor market data, job posting, and placement services.',
		papers: [],
		steps: [
			{ you: 'Submit Letter of Intent to LGU' },
			{ you: 'Conduct SRA/LRA and receive Certificate of No Objection' }
		],
		fullTime: '1 day per step',
		fullFee: '500–₱1000 for Certificate of No Objection',
		by: 'PESO Manager / Municipal Treasurer’s Office',
		anchor: 'employment_facilitation'
	},
	{
		id: 'peso-career-development-and-training',
		name: 'Career development and training',
		title: 'Career Development and Training',
		office: 'peso',
		groups: ['work'],
		time: '20 working days',
		fee: 'Free',
		words: 'seminar skills',
		about: 'Career counseling to help clients identify skills, interests, and career goals.',
		papers: [
			{ text: 'Letter of Intent (provided by student)' },
			{ text: 'Resume (student, applicant, or employee)' },
			{ text: 'Personal Assessment Form (SPES 02)' },
			{ text: 'Photocopy PSA Birth Certificate' },
			{ text: 'Form 138 for High School / Senior High School' },
			{ text: 'Recent Grades / School Registration (preferably 2nd Semester)' }
		],
		steps: [
			{ you: 'Visit PESO Office for guidance on SPES program' },
			{ you: 'Fill out required forms and submit requirements' },
			{ you: 'Sign contract under supervision' },
			{ you: 'Monitoring and program follow-up (approx. 20 working days)' },
			{ you: 'Payout of benefits (approx. 30 minutes)' }
		],
		fullTime: '20 working days for technical applications',
		by: 'PESO Manager',
		anchor: 'career_development_training'
	},
	{
		id: 'peso-livelihood-and-self-employment',
		name: 'Livelihood and self-employment',
		title: 'Livelihood and Self-Employment Promotion',
		office: 'peso',
		groups: ['work', 'business'],
		time: '3 to 20 working days',
		fee: 'Free',
		words: 'hanapbuhay capital negosyo',
		about:
			'Facilitates access to livelihood and self-employment programs including training, mentoring, and resources for aspiring entrepreneurs.',
		papers: [{ text: 'Photocopy of valid ID' }],
		steps: [
			{ you: 'Submit livelihood proposal to PESO for evaluation and recommendation to DOLE' },
			{ you: 'Supervise signing of proposal' },
			{ you: 'Monitor beneficiaries (approx. 20 working days)' },
			{ you: 'Release of support/resources (approx. 3 working days)' }
		],
		fullTime: '3–20 working days depending on step',
		by: 'PESO Manager',
		anchor: 'livelihood_self_employment'
	},
	{
		id: 'peso-help-desk-for-returning-overseas-workers',
		name: 'Help desk for returning overseas workers',
		title: 'Reintegration and Assistance PFW Help Desk',
		office: 'peso',
		groups: ['work'],
		time: '7 working days per step',
		fee: 'Free',
		words: 'ofw reintegration abroad',
		about:
			'Support for returning Filipino migrant workers to reintegrate into the local labor market.',
		papers: [{ text: 'Any documents related to the issue (referrals, pictures, police reports)' }],
		steps: [
			{ you: 'Report to PESO Office with required documents' },
			{ you: 'Interview and evaluation by PESO' },
			{ you: 'Referral and assistance provided to repatriated OFW/Migrant Worker' }
		],
		fullTime: '7 working days per step',
		by: 'PESO Manager',
		anchor: 'reintegration_helpdesk'
	},
	{
		id: 'peso-tesda-training-or-scholarship',
		name: 'TESDA training or scholarship',
		title: 'TESDA Training Referrals / Scholarships',
		office: 'peso',
		groups: ['work'],
		time: '7 working days',
		fee: 'Free',
		words: 'nc2 course skills',
		about:
			'Provide scholarships and financial assistance to encourage technical and vocational training.',
		papers: [{ text: 'Letter of Intent / Referral provided by PESO' }],
		steps: [
			{ you: 'Apply for TESDA courses or scholarships' },
			{ you: 'Conduct interview' },
			{ you: 'Write formal referral letters to TESDA accredited training centers' }
		],
		fullTime: '7 working days for complex transactions',
		by: 'PESO Manager',
		anchor: 'tesda_training_referrals'
	},
	{
		id: 'peso-spes-employment-certificate',
		name: 'SPES employment certificate',
		title: 'Issuance of Certificate of SPES Employment',
		office: 'peso',
		groups: ['work'],
		time: '3 working days or less',
		fee: 'Free',
		words: 'student summer job',
		about: 'Certify SPES participants for completing required working hours.',
		papers: [{ text: 'Proof of attendance / Daily Time Record (DTR)' }],
		steps: [
			{ you: 'Request certificate for employment credentials' },
			{ you: 'Interview and issuance of certificate by PESO' }
		],
		fullTime: '3 working days or less',
		by: 'PESO Manager',
		anchor: 'spes_certificate'
	},
	{
		id: 'peso-municipal-scholarship',
		name: 'Municipal scholarship',
		title: 'Municipal Scholarship Program',
		office: 'peso',
		groups: ['work'],
		time: '1 hour per exam',
		fee: 'Free',
		words: 'student college school iskolar',
		about: 'Provide financial assistance for deserving students to pursue tertiary education.',
		papers: [
			{ text: 'Application Letter' },
			{ text: 'Certificate of Registration' },
			{ text: 'Certificate of Grades' },
			{ text: 'Photocopies: Form 138 / School Card, Diploma, Good Moral Character' },
			{ text: 'Barangay Clearance' }
		],
		steps: [
			{ you: 'Apply for Municipal Scholarship and undergo examination' },
			{ you: 'Monitor beneficiaries' }
		],
		fullTime: '1 hour per exam / follow-up as needed',
		by: 'PESO Manager',
		anchor: 'municipal_scholarship'
	},
	{
		id: 'social-welfare-help-in-a-crisis',
		name: 'Help in a crisis',
		title: 'Assistance for Individual in Crisis Situation',
		office: 'social-welfare',
		groups: ['health'],
		time: '5 to 10 minutes',
		fee: 'Free',
		words: 'aics financial medical burial food assistance bulig tulong indigent poor hospital',
		about:
			'Provides immediate assistance for individuals in crisis situations, including subsistence, medical, and burial support.',
		papers: [
			{ text: 'For Subsistence: Brgy. Indigency, 1 Valid ID' },
			{
				text: 'For Medical Assistance: Prescription/Laboratory request, Brgy. Indigency, 1 Valid ID'
			},
			{
				text: 'For Burial Assistance (Non-Senior): Registered Death Certificate, Brgy. Indigency, 1 Valid ID'
			}
		],
		steps: [
			{
				you: 'Client to approach the MSWDO for assistance',
				office: 'Intake interview and advise to wait'
			},
			{ you: 'Assessment and recommendation of assistance', office: 'Prepare necessary documents' },
			{ you: 'Client proceeds to Mayor’s Office to have documents signed' },
			{ you: 'Client proceeds to Municipal Treasurer’s Office to receive cash assistance' }
		],
		fullTime: '5 - 10 minutes',
		by: 'Josephine T. Dela Cruz and other MSWDO staff / Mayor of Tanauan / Chona Simborio',
		anchor: 'assistance-crisis'
	},
	{
		id: 'social-welfare-referral-to-other-welfare-agencies',
		name: 'Referral to other welfare agencies',
		title: 'Referral to Regional and Other Welfare Agencies',
		office: 'social-welfare',
		groups: ['health'],
		time: '15 to 20 minutes',
		fee: 'Free',
		words: 'dswd pcso hospital',
		about: 'Refers clients to regional or specialized welfare agencies based on assessed needs.',
		papers: [
			{
				text: 'For Medical: Medical Abstract/Certificate, Laboratory request/Prescription/Hospital bill, Brgy. Indigency, 1 Valid ID'
			},
			{
				text: 'For Burial: Registered Death Certificate, Funeral Contract, Brgy. Indigency, 1 Valid ID'
			}
		],
		steps: [
			{
				you: 'Client approaches MSWDO for assistance',
				office: 'Interview and gather data about client and family'
			},
			{
				you: 'MSWDO prepares Social Case Study Report',
				office: 'Document assessment and recommendation'
			},
			{ you: 'Client proceeds to the recommended agency' }
		],
		fullTime: '15 - 20 minutes',
		by: 'Ruth Josephine T. Salubon and Arleen B. Cinco',
		anchor: 'referral-agencies'
	},
	{
		id: 'social-welfare-pre-marriage-counseling',
		name: 'Pre-marriage counseling',
		title: 'Issuance of Pre-Marriage Counseling Certificate',
		office: 'social-welfare',
		groups: ['family'],
		time: '2 hours',
		fee: 'Paid at the Treasurer',
		words: 'wedding kasal seminar',
		about:
			'Provides counseling and issues certification for couples applying for a marriage license.',
		papers: [
			{ text: 'Duly accomplished application form' },
			{ text: 'Official receipt for paid fee' },
			{ text: 'Attendance sheet from counseling session' }
		],
		steps: [
			{
				you: 'Applicants secure and fill out application form',
				office: 'Check and verify information; advise payment at MTO'
			},
			{
				you: 'Client pays corresponding fee at MTO',
				office: 'Prepare Social Case Study Report',
				at: "Treasurer's Office"
			},
			{ you: 'Client presents Official Receipt', office: 'Conduct Pre-Marriage Counseling' },
			{ you: 'Issuance of Pre-Marriage Certificate', office: 'Release certificate to applicant' }
		],
		fullTime: '2 hours',
		fullFee: 'Corresponding fee at MTO',
		by: 'Ruth Josephine T. Salubon / Ginny C. Quinos / MSWDO Staff / MTO personnel',
		anchor: 'pre-marriage-certificate'
	},
	{
		id: 'sanggunian-approval-of-a-barangay-budget-or-ordinance',
		name: 'Approval of a barangay budget or ordinance',
		title: 'Review and Approval of Barangay Budgets and/or Ordinances',
		office: 'sanggunian',
		groups: ['gov'],
		time: '2 weeks',
		fee: 'Free',
		words: 'council sb',
		about:
			'Review submitted barangay budgets for approval to ensure sound and effective financial management of each barangay.',
		papers: [
			{ text: 'Endorsement letter from Budget Office (Municipal Budget Office)' },
			{ text: 'Budget details (from Barangay)' },
			{ text: 'Other documents deemed necessary (from respective offices)' }
		],
		steps: [
			{ you: 'Present transmittal or endorsement of request' },
			{ you: 'Committee meeting conducted' },
			{ you: 'Passage of Resolution in a session' }
		],
		fullTime: '2 weeks',
		by: 'SB Secretary / SB Staff',
		anchor: 'review_approval_budgets'
	},
	{
		id: 'sanggunian-accreditation-of-an-association',
		name: 'Accreditation of an association',
		title: 'Applications for Accreditation of Associations',
		office: 'sanggunian',
		groups: ['gov', 'work'],
		time: '2 weeks',
		fee: 'Free',
		words: 'ngo group organization',
		about:
			'Assess requests of CSOs for accreditation to determine eligibility to implement programs/projects using government/public funds.',
		papers: [
			{ text: 'Fully filled out application form (Board Secretary; SB Office)' },
			{ text: 'By Laws of the organization (Requesting party)' },
			{ text: 'List of Officers and Members (Requesting party)' },
			{ text: 'Annual Accomplishment Report (Requesting party)' },
			{ text: 'Annual Financial Statement (Requesting party)' },
			{ text: 'Board Resolutions indicating intent (Requesting party)' },
			{ text: 'Certificate of Registration (SEC/DOLE/CDA etc.)' },
			{ text: 'Sworn Statement (Applicant, notarized)' }
		],
		steps: [
			{ you: 'Submit letter request for CSO accreditation to SB' },
			{ you: 'Conduct committee meeting' },
			{ you: 'Passage of Resolution in a session' }
		],
		fullTime: '2 weeks',
		by: 'SB Secretary / SB Staff',
		anchor: 'cso_accreditation'
	},
	{
		id: 'sanggunian-copy-of-an-ordinance-or-resolution',
		name: 'Copy of an ordinance or resolution',
		title: 'Issuance of Certified True Copies of Documents',
		office: 'sanggunian',
		groups: ['gov'],
		time: '5 minutes per step',
		fee: '₱80 a page',
		words: 'certified true copy document sb',
		about: 'Provide requesting parties with Sangguniang Bayan documents for legal purposes.',
		papers: [{ text: 'Letter request (Applicant)' }],
		steps: [
			{ you: 'Submit letter request to SB' },
			{ you: 'SB staff prepares requested documents' },
			{ you: 'Pay corresponding fee at Municipal Treasury Office (₱80/page)' },
			{ you: 'Present proof of payment / OR' },
			{ you: 'Receive the certified true copy' }
		],
		fullTime: '5 minutes per step',
		fullFee: '₱80/page',
		by: 'SB Secretary / SB Staff, MTO Staff',
		anchor: 'certified_true_copy'
	},
	{
		id: 'environment-request-a-garbage-pick-up',
		name: 'Request a garbage pick-up',
		title: 'Walk-in Clients Requesting the Garbage Pick-Up',
		office: 'environment',
		groups: ['place'],
		time: '1 to 2 days',
		fee: 'Free',
		words: 'basura trash waste',
		about:
			'Accommodates clients from households, establishments, or industries and other barangays that are out of routinary garbage collection to manage garbage and prevent health hazards.',
		papers: [
			{
				text: 'Letter Request / Brgy. Resolution',
				from: 'Requesting party to make a request from Mayor’s Office'
			}
		],
		steps: [
			{
				you: 'File a request to the Mayor’s Office, monitor if forwarded to MENRO, talk to MENRO regarding the request',
				office: 'Appoint the garbage collection team to pick the garbage for proper disposal',
				at: "Mayor's Office",
				time: '1 to 2 days',
				by: 'MENRO and SWM staff'
			}
		],
		who: 'Residential, Commercial, Institutional, Industrial',
		kind: 'Ministerial, Government to Citizens'
	},
	{
		id: 'environment-regular-garbage-collection',
		name: 'Regular garbage collection',
		title: 'Routinary Garbage Collection (RA 9003)',
		office: 'environment',
		groups: ['place'],
		time: '2 to 3 hours daily',
		fee: 'Free',
		words: 'basura trash schedule segregate',
		about:
			'Routinary garbage/waste collection as mandated by law for the protection of public health, safety, and environmental quality.',
		papers: [
			{
				text: 'Personal - Request Letter',
				from: 'Requesting party to make a request from Mayor’s Office'
			},
			{
				text: 'Barangay - Resolution',
				from: 'Requesting party to make a request from Mayor’s Office'
			}
		],
		steps: [
			{
				you: 'Place segregated garbage outside of the house during collection schedule; return garbage bin inside after collection',
				office: 'Immediately collect the waste/garbage for disposal',
				time: '2 to 3 hours daily schedule',
				by: 'SWM Section staff / Garbage collection'
			}
		],
		who: 'Residential, Commercial, Institutional, Industrial',
		kind: 'Governmental Function, Government to Citizens'
	},
	{
		id: 'environment-pollution-or-toxic-waste-complaint',
		name: 'Pollution or toxic waste complaint',
		title:
			'Enforcement of Hazardous and Toxic Waste Act, Clean Air Act, Clean Water Act, and Sanitation Code',
		office: 'environment',
		groups: ['place'],
		time: '1 to 2 days',
		fee: 'Free',
		words: 'smoke water smell reklamo report',
		about:
			'Enforces environmental laws to control, supervise, and regulate activities on toxic chemicals, hazardous waste, air, water, and sanitation.',
		papers: [
			{
				text: 'Request / Complaint',
				from: 'Requesting party to make a request or elevate complaint to Mayor’s Office'
			}
		],
		steps: [
			{
				you: 'File a written complaint/request to the Mayor’s Office',
				office: 'Act on it by setting a schedule for inspection of the environmental complaint',
				at: "Mayor's Office",
				time: '1 to 2 days',
				by: 'MENRO / Pollution Control staff'
			},
			{
				you: 'Monitor if request is forwarded to MENRO; talk to MENRO regarding the request/complaint',
				office:
					'If found affirmative of the violation, issue Cease-and-Desist Order after notice and administrative hearing',
				time: 'Depending on action taken',
				by: 'MENRO / Pollution Control staff'
			}
		],
		who: 'Residential, Commercial, Institutional, Industrial',
		kind: 'Regulatory - Governmental Function, Government to Citizens'
	},
	{
		id: 'environment-tree-cutting-permit',
		name: 'Tree cutting permit',
		title: 'Tree Cutting Permit (PD 705)',
		office: 'environment',
		groups: ['land', 'place'],
		time: '10 minutes',
		fee: '₱80',
		words: 'puno kahoy',
		about:
			'Supports implementation of PD 705 for proper management and conservation of forest resources.',
		papers: [
			{ text: 'Barangay Certification of No Objection', from: 'Barangay' },
			{ text: 'Pictures of the tree/s', from: 'Client to provide' },
			{
				text: 'Tax Declaration / OCT',
				from: 'If available - client to provide; if not - Municipal Assessor’s Office'
			},
			{ text: 'Proof of payment / OR', from: 'Municipal Treasurer’s Office' }
		],
		steps: [
			{
				you: 'Secure all necessary requirements; pay certification fee at Municipal Treasurer’s Office and present proof of payment; file documents in MENRO office',
				office: 'Immediately make/print certification as long as documents are complete',
				at: "Treasurer's Office",
				time: '10 minutes',
				fee: '₱80',
				by: 'MENRO Staff'
			}
		],
		who: 'Residential, Agricultural Sector',
		kind: 'Devolved Governmental Function, Government to Citizens'
	},
	{
		id: 'environment-coastal-clean-up',
		name: 'Coastal clean-up',
		title: 'Coastal Clean-up (PD 856 and RA 10654)',
		office: 'environment',
		groups: ['place'],
		time: '1 to 2 days',
		fee: 'Free',
		words: 'beach dagat volunteer',
		about:
			'Supports PD 856 and RA 10654 in promoting public health, preventing deterioration, and eliminating illegal, unreported, and unregulated fishing activities.',
		papers: [
			{ text: 'Letter Request', from: 'Requesting party to file request to Mayor’s Office' }
		],
		steps: [
			{
				you: 'File a written complaint/request to the Mayor’s Office; monitor if forwarded to MENRO; talk to MENRO regarding the request/complaint',
				office:
					'Conduct inspection and coordinate with barangay officials and other stakeholders/participants',
				at: "Mayor's Office",
				time: '1 to 2 days',
				by: 'MENRO / Solid Waste Section Staff'
			}
		],
		who: 'Households, NGOs, Barangays',
		kind: 'Devolved Governmental Function, Government to Citizens'
	},
	{
		id: 'budget-review-of-barangay-and-sk-budgets',
		name: 'Review of barangay and SK budgets',
		title: 'Assist/Review Barangay Annual, Supplemental and SK Budget of 54 Barangays',
		office: 'budget',
		groups: ['gov'],
		time: '1 day',
		fee: 'Free',
		words: 'annual supplemental',
		about:
			'Assistance and review of the annual, supplemental budget of barangay and SK budget of 54 barangays of this municipality for the approval at Sanggunian Bayan.',
		papers: [
			{ text: 'Appropriation Ordinance', from: 'Barangay Appropriation Ordinance' },
			{ text: 'Budget forms', from: 'Municipal Budget Office' },
			{ text: 'PPAs, AIP & APP', from: 'Barangay to submit such documents' }
		],
		steps: [
			{
				you: 'Compliance of all required forms, resolutions and ordinance.',
				office: 'Review the mandatory obligations and the PPAs',
				time: '1 day',
				by: 'Charito Martija, Ermel Milo A. Pilola'
			},
			{
				you: 'If all are in order, it will be transmitted to SB',
				office: 'Transmit to Sanggunian Bayan',
				time: '10 minutes',
				by: 'Charito Martija, Ermel Milo A. Pilola'
			}
		],
		who: 'Barangay Treasurer, Punong Barangay, SK Chairperson, SK Treasurer',
		kind: 'Simple, G2G'
	},
	{
		id: 'budget-purchase-requests',
		name: 'Purchase requests',
		title: 'Received Purchase Request of All Municipal Transactions',
		office: 'budget',
		groups: ['gov'],
		time: '15 minutes',
		fee: 'Free',
		words: 'pr',
		about:
			'To review the appropriations on the specific item in the Annual or Supplemental budget and to certify the availability of funds for Maintenance and Other Operating Expenses and Capital Outlay.',
		papers: [
			{
				text: 'Approved Purchase Request (signed by the Requesting Dept. Head, Supply Officer and LCE)',
				from: 'Respective offices'
			},
			{ text: 'Updated PPMP if needed', from: 'Respective offices' }
		],
		steps: [
			{
				you: 'Compliance of all required forms, resolutions and ordinance.',
				office: 'Signed as to availability of Appropriation/ Allotment',
				time: '15 minutes',
				by: 'Geraldine A. Bacolod, Charito Martija'
			}
		],
		who: 'Respective LGU offices',
		kind: 'Simple, G2G'
	},
	{
		id: 'budget-obligation-slips-and-vouchers',
		name: 'Obligation slips and vouchers',
		title: 'Received Obligation Slip and Voucher of All Municipal Transactions',
		office: 'budget',
		groups: ['gov'],
		time: '20 minutes',
		fee: 'Free',
		words: 'obr',
		about:
			'This is to obligate payables for both internal and external stakeholders of the municipality.',
		papers: [
			{
				text: 'Approved Obligation Slip, PR, PO, Canvass, Abstract, Inspection Report, PPMP and other attachments needed',
				from: 'Respective offices'
			}
		],
		steps: [
			{
				you: 'Compliance with the required attachment/ documents.',
				office: 'Check as to completeness of documents and transmit to Accounting Office',
				time: '20 minutes',
				by: 'Geraldine A. Bacolod, Charito Martija'
			}
		],
		who: 'Respective LGU offices',
		kind: 'Simple, G2G'
	},
	{
		id: 'planning-zoning-certification-or-locational-clearance',
		name: 'Zoning certification or locational clearance',
		title: 'Issuance of Zoning Certification / Locational Clearance Application',
		office: 'planning',
		groups: ['land', 'business'],
		time: '20 to 30 minutes',
		fee: 'From ₱240',
		words: 'build house balay lot building zone',
		about:
			'A Zoning Clearance/Certification is required to ensure that the proposed structure and activity are allowed within the particular zone or location based on the Municipal Zoning Ordinance No. 7 Series of 2001 approved under Sangguniang Bayan Resolution No. 01-207 Series of 2001.',
		papers: [
			{ text: 'Duly Notarized Locational Clearance Form (1 Original)', from: 'MPDO' },
			{
				text: 'Current year’s Tax Declaration (1 Original, 1 Photocopy)',
				from: 'Municipal Assessor’s Office'
			},
			{
				text: 'Current year’s Tax Clearance (2 Original, 1 Photocopy)',
				from: 'Municipal Treasurer’s Office'
			},
			{ text: 'Technical Description (2 Certified True Copies)', from: 'DENR Tacloban City' },
			{
				text: 'Barangay Clearance with Specific Purpose (1 Original, 1 Photocopy)',
				from: 'Concerned Barangay'
			},
			{
				text: 'Building Plan (2 sets signed and sealed)',
				from: 'Licensed Civil Engineer, Architect, Electrical Engineer, and Master Plumber'
			},
			{
				text: 'Bill of Materials (2 sets signed and sealed)',
				from: 'Licensed Civil Engineer / Architect'
			},
			{
				text: 'Technical Specifications (2 sets signed and sealed)',
				from: 'Licensed Civil Engineer / Architect'
			},
			{
				text: 'Proof of Ownership (whichever is applicable – 2 certified true copies)',
				from: 'LRA / Registered Lot Owner'
			},
			{
				text: 'Current year’s Professional Tax Receipt (PTR) & PRC License (2 copies – originally signed and sealed)',
				from: 'Licensed Civil Engineer / Architect / Electrical Engineer / Master Plumber'
			},
			{
				text: 'Supplemental Documents (Structural Design & Analysis, DPWH Clearance, SB/Barangay Resolution, ECC/CNC, Authorization Letter, IDs, Long Yellow Envelope)',
				from: 'As applicable'
			}
		],
		steps: [
			{
				you: 'Secure application form and list of requirements from MPDO',
				office: 'Provide form and checklist, prepare two copies per document',
				time: '5 minutes',
				by: 'Climaco E. Primer'
			},
			{
				you: 'Submit accomplished form and requirements',
				office: 'Check documents for completeness and advise client to pay fees at MTO',
				time: '5 to 10 minutes',
				by: 'Climaco E. Primer'
			},
			{
				you: 'Pay corresponding fee at MTO',
				at: "Treasurer's Office",
				time: '5 minutes',
				by: 'Carmencita Boco / Miracelo Vertudes / Ma. Clenia Pilola'
			},
			{
				you: 'Submit Official Receipt',
				office: 'Issue Zoning Certification / Clearance',
				time: '5 minutes',
				by: 'Climaco E. Primer'
			}
		],
		fullTime: '20-30 minutes',
		who: 'Developers, Property Lot Owners, Organizations',
		kind: 'Simple, G2C – Government to Citizen',
		anchor: 'zoning-clearance'
	},
	{
		id: 'hr-certificate-of-employment',
		name: 'Certificate of employment',
		title: 'Request for Certification',
		office: 'hr',
		groups: ['work', 'gov'],
		time: '10 to 15 minutes',
		fee: '₱30',
		words: 'service record',
		about:
			'Provide employment records of requesting parties, whether resigned, retired, or currently employed, for any legal purpose.',
		papers: [
			{ text: 'Proof of payment / Official Receipt (MTO)' },
			{ text: 'Authorization letter with valid IDs if through representative' }
		],
		steps: [
			{ you: 'Proceed to HR office and verbally request for certification' },
			{ you: 'Pay corresponding fee at Municipal Treasurer’s Office', at: "Treasurer's Office" },
			{ you: 'Present OR and wait for issuance of certification' }
		],
		fullTime: 'Approx. 10–15 minutes',
		fullFee: '₱30',
		by: 'HRMO / Municipal Treasurer Staff',
		anchor: 'request_certification'
	},
	{
		id: 'hr-internship-for-college-students',
		name: 'Internship for college students',
		title: 'Internship Program (OJT) of College Students',
		office: 'hr',
		groups: ['work'],
		time: '30 minutes to 1 hour per step',
		fee: 'Free',
		words: 'ojt on-the-job',
		about:
			'Offer On-the-Job Training (OJT) to eligible college students as a pre-requisite before graduation.',
		papers: [
			{ text: 'Endorsement letter from school OJT coordinator/dean' },
			{ text: 'Resume with latest picture (student provided)' }
		],
		steps: [
			{ you: 'Submit endorsement letter to Office of the Mayor', at: "Mayor's Office" },
			{ you: 'HR staff informs student of internship start date' },
			{ you: 'Attend orientation and begin internship at assigned office' },
			{ you: 'Submit accomplishment report and rating sheet upon completion' }
		],
		fullTime: 'Varies (30 min–1 hour per step)',
		by: 'HRMO / Mayor’s Office Staff',
		anchor: 'internship_program'
	},
	{
		id: 'hr-work-immersion-for-grade-12',
		name: 'Work immersion for Grade 12',
		title: 'Work Immersion Program for Grade 12 Students',
		office: 'hr',
		groups: ['work'],
		time: 'About 30 minutes per step',
		fee: 'Free',
		words: 'senior high student',
		about:
			'LGU serves as work immersion venue for Grade 12 students as pre-requisite before graduation.',
		papers: [
			{ text: 'Memorandum of Agreement (School)' },
			{ text: 'SB Resolution (Sangguniang Bayan)' },
			{ text: 'Application Letter, Resume, Medical Certificate, Parent Consent (Student)' }
		],
		steps: [
			{ you: 'Submit endorsement letter and MOA via Mayor’s Office', at: "Mayor's Office" },
			{ you: 'HRMO orients students and assigns them to offices' },
			{ you: 'Submit accomplishment report, rating sheet, and DTR upon completion' }
		],
		fullTime: 'Approx. 30 min per transaction step',
		by: 'HRMO / Mayor’s Office / Sangguniang Bayan Officials',
		anchor: 'work_immersion'
	},
	{
		id: 'hr-apply-for-a-permanent-job',
		name: 'Apply for a permanent job',
		title: 'Application to Job Vacancies (Plantilla Positions)',
		office: 'hr',
		groups: ['work'],
		time: '4 to 5 hours',
		fee: 'Free',
		words: 'plantilla vacancy trabaho hiring',
		about:
			'Publishes vacant funded positions for individuals entering government service or seeking promotion.',
		papers: [
			{ text: 'Application letter addressed to Municipal Mayor' },
			{ text: 'Duly accomplished PDS (CSC form 212)' },
			{ text: 'Authenticated TOR, Diploma, Civil Service or PRC Eligibility' },
			{ text: 'Medical certificate, clearances, and other supporting documents' }
		],
		steps: [
			{ you: 'Check posted vacant positions and submit application documents' },
			{ you: 'Evaluation by HRMO / HRMPSB' },
			{ you: 'Interview and assessment conducted' },
			{ you: 'Submission of complete requirements upon qualification' },
			{ you: 'Oath of Office facilitated by HRMO' }
		],
		fullTime: '4–5 hours total',
		by: 'HRMO / HR Staff',
		anchor: 'job_vacancies_plantilla'
	},
	{
		id: 'hr-apply-for-a-job-order-or-casual-job',
		name: 'Apply for a job order or casual job',
		title: 'Application to Job Vacancies (Job Order / Casual)',
		office: 'hr',
		groups: ['work'],
		time: '30 to 45 minutes per step',
		fee: 'Free',
		words: 'trabaho hiring jo',
		about: 'LGU offers contract-based positions for limited term employment.',
		papers: [
			{ text: 'Duly accomplished PDS (CSC form 212)' },
			{ text: 'Medical certificate' },
			{ text: 'Barangay, Court, Police Clearance' }
		],
		steps: [
			{ you: 'Submit PDS to HR Office' },
			{ you: 'Evaluation, interview, and endorsement to LCE' },
			{ you: 'Secure complete requirements and prepare contract / appointment' },
			{ you: 'Report to HRMO for orientation and assignment' }
		],
		fullTime: 'Approx. 30–45 minutes per step',
		by: 'HRMO / HR Staff',
		anchor: 'job_vacancies_casual'
	},
	{
		id: 'engineering-building-permit',
		name: 'Building permit',
		title: 'Issuance of Building Permit',
		office: 'engineering',
		groups: ['land', 'business'],
		time: '4 to 7 days',
		fee: 'By schedule',
		words: 'construct house balay',
		about:
			'A Building Permit is required prior to construction, alteration, major repair, renovation, or conversion of any building/structure. Ancillary and Accessory Permits may also be required.',
		papers: [
			{ text: 'Application Form (NBC Form B-01)' },
			{ text: 'Barangay Clearance' },
			{
				text: 'Certified True Copy of Original Certificate of Title (OCT/TCT/Tax Declaration) or lease agreement'
			},
			{ text: 'Latest Real Property Tax Receipt / Tax Clearance' },
			{ text: 'Locational and Zoning Clearance from MPDO' },
			{ text: 'Bill of Materials / Cost Estimate signed by Licensed Civil Engineer or Architect' },
			{ text: 'Building Plans with specifications signed by licensed professionals (5 sets)' },
			{ text: 'Sketch Plan of Land with Technical Description (2 copies)' },
			{ text: 'DPWH Clearance if along National Road' }
		],
		steps: [
			{ you: 'Submit duly accomplished application form and requirements' },
			{
				you: 'Pay corresponding fees at MTO and submit Official Receipt to MEO',
				at: "Treasurer's Office"
			},
			{ you: 'Return receiving copy of transmittal' },
			{ you: 'Log and receive the Building Permit' }
		],
		fullTime: '4–7 days',
		fullFee: 'As per IRR of PD 1096 / Municipal schedule',
		by: 'Engr. Raul S. Soliva / Hector Quizol / John Ike Cinco',
		anchor: 'building_permit'
	},
	{
		id: 'engineering-occupancy-permit',
		name: 'Occupancy permit',
		title: 'Issuance of Occupancy Permit',
		office: 'engineering',
		groups: ['land', 'business'],
		time: '4 to 6 days',
		fee: '₱360 or by type',
		words: 'finished building move in',
		about:
			'Certificate of Occupancy issued after payment of fees and compliance with building requirements. Partial or additional occupancy permits may be issued if necessary.',
		papers: [
			{ text: 'Application for Certificate of Occupancy' },
			{ text: 'Certificate of Completion (Notarized)' },
			{ text: 'Certificate of Completion (Electrical Works)' },
			{ text: 'As-Built Plans and Specifications signed by professionals' },
			{ text: 'Daily Construction Logbook' }
		],
		steps: [
			{ you: 'Submit application form and requirements' },
			{
				you: 'Pay corresponding fees at MTO and submit Official Receipt',
				at: "Treasurer's Office"
			},
			{ you: 'Inspection and verification' },
			{ you: 'Log and receive the Occupancy Permit' }
		],
		fullTime: '4–6 days',
		fullFee: '₱360 (Commercial/Institutional), Residential varies',
		by: 'Engr. Raul S. Soliva / Hector Quizol / John Ike Cinco',
		anchor: 'occupancy_permit'
	},
	{
		id: 'engineering-fencing-permit',
		name: 'Fencing permit',
		title: 'Issuance of Fencing Permit',
		office: 'engineering',
		groups: ['land'],
		time: '2 to 3 working days',
		fee: 'By length',
		words: 'fence wall',
		about:
			'Permit required prior to construction, erection, alteration, or repair of fencing structures.',
		papers: [
			{ text: 'Application for Fencing Permit' },
			{ text: 'Zoning Clearance' },
			{ text: 'Approved Survey Plan (Certified True Copy)' },
			{ text: 'Certified True Copy of OCT/TCT/Tax Declaration (2 copies) or lease agreement' },
			{ text: 'Latest Real Property Tax Receipt' },
			{ text: 'Fencing Plans signed by Licensed Civil Engineer or Architect' },
			{ text: 'DPWH Clearance if along National Road' }
		],
		steps: [
			{ you: 'Secure application form and required documents' },
			{ you: 'Submit application and documents' },
			{ you: 'Fee computation and issuance of order of payment' },
			{ you: 'Pay fees and submit Official Receipt' },
			{ you: 'Verification and building inspection' },
			{ you: 'Processing and issuance of Fencing Permit' }
		],
		fullTime: '2–3 working days',
		fullFee: 'As per IRR of PD 1096 / per linear meter',
		by: 'Engr. Raul S. Soliva / Hector Quizol / John Ike Cinco / Climaco Primer',
		anchor: 'fencing_permit'
	},
	{
		id: 'engineering-demolition-permit',
		name: 'Demolition permit',
		title: 'Issuance of Demolition Permit',
		office: 'engineering',
		groups: ['land'],
		time: '1 to 2 days',
		fee: 'By schedule',
		words: 'tear down remove',
		about: 'Permit required before demolition of any building/structure.',
		papers: [{ text: 'Application Letter / Resolution' }],
		steps: [
			{ you: 'Submit application letter' },
			{ you: 'Conduct inspection' },
			{ you: 'Fee computation and issuance of order of payment' },
			{ you: 'Pay fees and submit Official Receipt' },
			{ you: 'Processing and issuance of Demolition Permit' }
		],
		fullTime: '1–2 days',
		fullFee: 'As per IRR of PD 1096',
		by: 'Engr. Raul Soliva / Hector Quizol / John Ike Cinco',
		anchor: 'demolition_permit'
	},
	{
		id: 'engineering-excavation-permit',
		name: 'Excavation permit',
		title: 'Issuance of Excavation Permit',
		office: 'engineering',
		groups: ['land'],
		time: '1 to 2 days',
		fee: 'By schedule',
		words: 'dig',
		about: 'Permit required before excavation work on any site.',
		papers: [{ text: 'Application Letter / Resolution' }],
		steps: [
			{ you: 'Submit application letter' },
			{ you: 'Conduct inspection' },
			{ you: 'Fee computation and issuance of order of payment' },
			{ you: 'Pay fees and submit Official Receipt' },
			{ you: 'Processing and issuance of Excavation Permit' }
		],
		fullTime: '1–2 days',
		fullFee: 'As per IRR of PD 1096',
		by: 'Engr. Raul Soliva / Hector Quizol / John Ike Cinco / Climaco Primer',
		anchor: 'excavation_permit'
	},
	{
		id: 'engineering-electrical-permit',
		name: 'Electrical permit',
		title: 'Application for Electrical Permit',
		office: 'engineering',
		groups: ['land'],
		time: '1 to 2 days',
		fee: '₱207.45 or ₱360',
		words: 'kuryente leyeco wiring power',
		about: 'Permit required before electrical installation or modification in buildings.',
		papers: [{ text: 'Application Letter / Resolution' }],
		steps: [
			{ you: 'Submit requirements' },
			{ you: 'Transmittal to Fire Safety' },
			{ you: 'Site inspection' },
			{ you: 'Issue order of payment' },
			{ you: 'Pay fees and submit Official Receipt' },
			{ you: 'Submit CFEI for signature' },
			{ you: 'Building Official signs CFEI and issues Electrical Permit' }
		],
		fullTime: '1–2 days',
		fullFee: 'Residential – ₱207.45, Commercial/Institutional – ₱360',
		by: 'Engr. Raul Soliva / Hector Quizol / John Ike Cinco / Climaco Primer',
		anchor: 'electrical_permit'
	},
	{
		id: 'engineering-burial-permit',
		name: 'Burial permit',
		title: 'Application for Burial Permit',
		office: 'engineering',
		groups: ['family'],
		time: '2 to 3 hours',
		fee: '₱100',
		words: 'cemetery patay lubong funeral',
		about: 'Permit required for burial in cemeteries.',
		papers: [{ text: 'Registered Death Certificate' }, { text: 'Application Form' }],
		steps: [
			{ you: 'Submit death certificate and application' },
			{ you: 'Inspection at cemetery' },
			{ you: 'Pay fee and submit Official Receipt' },
			{ you: 'Log and receive Burial Permit' }
		],
		fullTime: '2–3 hours',
		fullFee: '₱100',
		by: 'Hector Quizol / Analyn Udtohan / Margielyn Malate / John Ike Cinco',
		anchor: 'burial_permit'
	},
	{
		id: 'engineering-water-connection-certificate',
		name: 'Water connection certificate',
		title: 'Issuance of Water Connection Certificate',
		office: 'engineering',
		groups: ['land'],
		time: '1 day',
		fee: '₱430',
		words: 'tubig faucet',
		about: 'Certificate required for water connection in residential or commercial buildings.',
		papers: [
			{ text: 'Tax Declaration (photocopy)' },
			{ text: 'Affidavit of Consent if not the lot owner' },
			{ text: 'Original Building Permit' },
			{ text: 'As-built plan (if concrete structure)' },
			{ text: 'Picture of structure' },
			{ text: 'Barangay Clearance' },
			{ text: 'Locational Clearance' }
		],
		steps: [
			{ you: 'Submit requirements' },
			{ you: 'Pay fees and submit Official Receipt' },
			{ you: 'Site inspection and approval' },
			{ you: 'Claim the certificate' }
		],
		fullTime: '1 day',
		fullFee: '₱430',
		by: 'Hector Quizol / John Ike Cinco',
		anchor: 'water_connection_certificate'
	},
	{
		id: 'engineering-yearly-inspection-of-a-business-building',
		name: 'Yearly inspection of a business building',
		title: 'Annual Inspection for Commercial Establishment',
		office: 'engineering',
		groups: ['business'],
		time: '2 to 6 days',
		fee: 'By schedule',
		words: 'annual commercial',
		about:
			'Annual inspection to ensure compliance with building and safety regulations for commercial establishments.',
		papers: [{ text: 'Business Permit Application Form' }, { text: 'Detailed Structural Plan' }],
		steps: [
			{ you: 'Secure application form' },
			{ you: 'Inspection of establishment' },
			{ you: 'Fee computation and issuance of order of payment' },
			{ you: 'Pay fees and submit Official Receipt' },
			{ you: 'Approval and logging of Business Permit Application' }
		],
		fullTime: '2–6 days',
		fullFee: 'As per IRR of PD 1096',
		by: 'Engr. Raul Soliva / Hector Quizol / Margielyn Malate / Climaco Primer / John Ike Cinco',
		anchor: 'annual_inspection'
	},
	{
		id: 'engineering-infrastructure-project-request',
		name: 'Infrastructure project request',
		title: 'Municipal and Barangay Infrastructure Project',
		office: 'engineering',
		groups: ['gov', 'place'],
		time: '7 days or more',
		fee: 'Not listed',
		words: 'road barangay project',
		about: 'Request and evaluation of public infrastructure projects.',
		papers: [{ text: 'Request Letter / Resolution' }],
		steps: [
			{ you: 'Present request letter' },
			{ you: 'Inspection and evaluation of project' },
			{ you: 'Estimate preparation, drafts, and working drawings' },
			{ you: 'Approval and signing of project proposal' }
		],
		fullTime: '7+ days depending on complexity',
		fullFee: 'None specified',
		by: 'Hector Quizol / John Ike Cinco / Engr. Realen Cabaguing / Municipal Mayor / Barangay Chairperson',
		anchor: 'municipal_infrastructure'
	},
	{
		id: 'assessor-copy-of-property-assessment-records',
		name: 'Copy of property assessment records',
		title: 'Issuance of Certification/Certified True Copies of Assessment Records',
		office: 'assessor',
		groups: ['land'],
		time: '37 minutes',
		fee: '₱80',
		words: 'tax declaration certified lot land title',
		about:
			'Provide certified copies of real property assessment records including Tax Declarations (with/without property holdings, no improvement, and history tracer) for owners or authorized representatives.',
		papers: [
			{ text: 'Request Form (Municipal Assessor’s Office)' },
			{ text: 'Latest RPT Official Receipt (From owner)' },
			{ text: 'Tax Receipt (Municipal Treasurer’s Office)' },
			{ text: 'Authorization letter or valid documents of inheritance/heirship (if applicable)' }
		],
		steps: [
			{ you: 'Proceed to MASSO and verbalize request' },
			{
				you: 'If not delinquent, pay fees at Municipal Treasurer’s Office',
				at: "Treasurer's Office"
			},
			{ you: 'Present official receipt and wait while records are processed' },
			{ you: 'Certification checked & signed by the assessor' },
			{ you: 'Receive approved certification' }
		],
		fullTime: '37 minutes',
		fullFee: '₱80 (includes documentary stamp tax)',
		by: 'Engr. Rochel M. Orit, R.E.A., R.E.B., M.P.R.M / MASSO Personnel',
		anchor: 'ctc_assessment'
	},
	{
		id: 'assessor-transfer-or-revise-a-tax-declaration',
		name: 'Transfer or revise a tax declaration',
		title: 'Transfer/Revision of Real Property Tax Declaration',
		office: 'assessor',
		groups: ['land'],
		time: 'About 47 days',
		fee: 'Transfer fee and tax',
		words: 'new owner sale inherit lot',
		about:
			'Transfer or revise real property tax declarations upon submission of registered documents, certified electronic copy of title, or approved subdivision/consolidation plan.',
		papers: [
			{
				text: 'Certified True Copies of Proof of Ownership (Title, Deeds, CAR/eCAR, Approved Subdivision Plan, Lot Technical Description)'
			},
			{ text: 'Latest RPT receipt or tax clearance' },
			{ text: 'History Tracer / Old Tax Declaration' },
			{ text: 'Special Power of Attorney (if applicable)' },
			{ text: 'Valid ID(s) of owner, seller, buyer, or authorized representative' }
		],
		steps: [
			{ you: 'Proceed to MASSO and submit documents' },
			{ you: 'MASSO verifies documents and enters data on Tax Declaration' },
			{ you: 'Recommendation sent to Provincial Assessor for approval' },
			{ you: 'Receive approved Tax Declaration' },
			{ you: 'Notice of Assessment is prepared and released' }
		],
		fullTime: '47 days & 21 minutes',
		fullFee: 'Transfer Fee & Real Property Tax (as prescribed)',
		by: 'Engr. Rochel M. Orit, R.E.A., R.E.B., M.P.R.M / MASSO Personnel',
		anchor: 'transfer_revision'
	},
	{
		id: 'assessor-assessment-of-a-new-building-or-machinery',
		name: 'Assessment of a new building or machinery',
		title: 'Appraisal and Assessment of Newly Installed Machinery/Buildings',
		office: 'assessor',
		groups: ['land', 'business'],
		time: 'About 47 days',
		fee: 'Free',
		words: 'appraisal',
		about:
			'Ocular inspection and reassessment of newly constructed buildings, newly installed machineries, or improvements for taxation purposes.',
		papers: [
			{ text: 'Notice of Inspection (MASSO)' },
			{ text: 'Deed of Sale / Affidavit of Consent' },
			{ text: 'Floor Plan or Sketch Layout and Floor Area' },
			{ text: 'Pictures of Building or Machinery' },
			{ text: 'Community Tax Certificate' },
			{ text: 'Receipt for Real Property Tax up to the current year' }
		],
		steps: [
			{ you: 'Proceed to MASSO and verbalize request' },
			{ you: 'Ocular inspection conducted' },
			{ you: 'Submit FAAS and supporting documents' },
			{ you: 'Data typed on Tax Declaration; cancel old forms' },
			{ you: 'Submit to Provincial Assessor for approval' },
			{ you: 'Receive approved Tax Declaration' },
			{ you: 'Prepare and serve Notice of Assessment' }
		],
		fullTime: '47 days, 4 hours & 11 minutes',
		by: 'Engr. Rochel M. Orit, R.E.A., R.E.B., M.P.R.M / MASSO Personnel / Municipal Engineering Office',
		anchor: 'appraisal_assessment'
	},
	{
		id: 'assessor-record-a-mortgage-lien-or-bail-bond',
		name: 'Record a mortgage, lien or bail bond',
		title: 'Annotation of Bail Bonds, Mortgages, Liens, and Encumbrances',
		office: 'assessor',
		groups: ['land'],
		time: '21 minutes',
		fee: 'Free',
		words: 'annotation loan bank',
		about:
			'Update the tax declaration to reflect annotations for bail bonds, mortgages, liens, or other encumbrances.',
		papers: [],
		steps: [
			{ you: 'Verify records at Provincial Assessor’s Office' },
			{ you: 'Submit request to MASSO for annotation' },
			{ you: 'Check & sign the Tax Declaration' },
			{ you: 'Receive annotated Tax Declaration copy' }
		],
		fullTime: '21 minutes',
		by: 'Engr. Rochel M. Orit, R.E.A., R.E.B., M.P.R.M / Enriqueto O. Portula, R.E.A',
		anchor: 'annotation'
	},
	{
		id: 'assessor-correct-a-property-assessment',
		name: 'Correct a property assessment',
		title: 'Correctional Revision: Sec. 221 R.A. 7160',
		office: 'assessor',
		groups: ['land'],
		time: 'About 48 days',
		fee: 'Free',
		words: 'wrong area revision',
		about:
			"Correct assessment errors, changes in actual use, partial destruction, improvements, or errors in declarant's name or area.",
		papers: [
			{ text: 'Affidavit of Waiver' },
			{ text: 'Sketch Plan' },
			{ text: 'Building Permit' },
			{ text: 'Affidavit of two adjoining lot owners' },
			{ text: 'Birth/Death Certificate' },
			{ text: 'Affidavit of Correction' },
			{ text: 'Lot Technical Description BL Forms' },
			{ text: 'Affidavit of one and the same person' }
		],
		steps: [
			{ you: 'Submit request to MASSO and conduct ocular inspection' },
			{ you: 'Write information on FAAS' },
			{ you: 'Submit FAAS for appraisal & assessment' },
			{ you: 'Type info on Tax Declaration; cancel old forms' },
			{ you: 'Client signs Sworn Statement' },
			{ you: 'Recommendation sent to Provincial Assessor' },
			{ you: 'Submit Tax Declaration to Provincial Assessor' },
			{ you: 'Receive approved Tax Declaration' },
			{ you: 'Prepare and serve Notice of Assessment' }
		],
		fullTime: '48 days, 6 hours & 1 minute',
		by: 'Engr. Rochel M. Orit, R.E.A., R.E.B., M.P.R.M / MASSO Personnel',
		anchor: 'correctional_revision'
	},
	{
		id: 'treasurer-cedula-community-tax-certificate',
		name: 'Cedula (community tax certificate)',
		title: 'Issuance of Community Tax Certificate (Cedula)',
		office: 'treasurer',
		groups: ['family', 'work'],
		time: '5 minutes',
		fee: 'From ₱5',
		words: 'sedula ctc residence',
		about:
			'Community Tax is collected for individuals 18 years old and above who are regularly employed and individuals required by law to file income tax.',
		papers: [
			{ text: 'Individual: Valid Identification Card', from: 'Any government issued ID' },
			{
				text: 'Individual: Old Community Tax Certificate (CTC)',
				from: 'Provided by Individual Taxpayer'
			},
			{ text: 'Individual: Client Information Slip', from: 'Municipal Treasurer’s Office' },
			{ text: 'Business: Valid ID of Owner or Representative', from: 'Any government issued ID' },
			{ text: 'Business: Old Community Tax Certificate (CTC)', from: 'Provided by Business Owner' },
			{
				text: 'Business: Annual Gross Receipts duly certified',
				from: 'Business/Company Accounting Office'
			}
		],
		steps: [
			{
				you: 'Present valid ID or client information slip',
				office: 'Revenue Collection Clerk writes down info and computes amount.'
			},
			{
				you: 'Pay the computed amount',
				office: 'Revenue Collection Clerk issues the Community Tax Certificate.'
			}
		],
		fullTime: '5 minutes',
		fullFee:
			'Individual: ₱5, Business: ₱500 + ₱1 per ₱1,000 gross income or ₱2 per ₱5,000 gross receipts/assessed value.',
		by: 'Revenue Collection Clerks',
		anchor: 'cedula'
	},
	{
		id: 'treasurer-pay-real-property-tax',
		name: 'Pay real property tax',
		title: 'Payment for Current/Delinquent Real Property Tax',
		office: 'treasurer',
		groups: ['land'],
		time: '5 to 10 minutes',
		fee: 'Based on value',
		words: 'amilyar rpt delinquent lot',
		about:
			'Real properties such as land, buildings, and machinery are assessed by the Municipal Assessor’s Office. Payments can be annual, semi-annual, or quarterly. Payment within the first quarter can avail 20% discount if no delinquency exists.',
		papers: [
			{
				text: 'Official Receipt of previous years or latest Property Tax Assessment',
				from: 'Owner’s Copy'
			},
			{
				text: 'Copy of Latest Tax Declaration of the Property',
				from: 'Office of the Municipal Assessor'
			},
			{ text: 'Verification/Assessment Slip', from: 'Office of the Municipal Assessor' }
		],
		steps: [
			{
				you: 'Proceed to Revenue Collection Clerk',
				office: 'Verification, acceptance of payment and issuance of Official Receipt.'
			},
			{
				you: 'Pay the necessary amount',
				office: 'Revenue Collection Clerk computes and accepts payment and issues Official Receipt.'
			}
		],
		fullTime: '5-10 minutes',
		fullFee: 'Depends on assessment value of the property.',
		by: 'Revenue Collection Clerks',
		anchor: 'real-property-tax'
	},
	{
		id: 'treasurer-tax-clearance',
		name: 'Tax clearance',
		title: 'Issuance of Tax Clearance Certificate',
		office: 'treasurer',
		groups: ['land', 'business'],
		time: '5 to 15 minutes',
		fee: '₱80',
		words: 'rpt',
		about: 'Tax clearance certificate is proof that all real property taxes have been paid.',
		papers: [
			{
				text: 'Official Receipt of previous years or latest Property Tax Assessment',
				from: 'Owner’s Copy'
			},
			{
				text: 'Copy of Latest Tax Declaration of the Property',
				from: 'Office of the Municipal Assessor'
			},
			{ text: 'Verification/Assessment Slip', from: 'Office of the Municipal Assessor' }
		],
		steps: [
			{
				you: 'Proceed to Revenue Collection Clerk (RCC)',
				office: 'Verification, acceptance, and issuance of Official Receipt.'
			},
			{ you: 'Wait for Tax Clearance for signature by Municipal Treasurer or representative.' },
			{ you: 'Receive original copy of the Clearance/Certification signed by Municipal Treasurer.' }
		],
		fullTime: '5-15 minutes',
		fullFee: '₱80',
		by: 'Revenue Collection Clerks and other MTO Personnel',
		anchor: 'tax-clearance'
	},
	{
		id: 'treasurer-transfer-tax',
		name: 'Transfer tax',
		title: 'Payment of Transfer Tax / Issuance of Transfer Fee Certificate',
		office: 'treasurer',
		groups: ['land'],
		time: '5 to 15 minutes',
		fee: 'Based on value',
		words: 'sale sell lot buy',
		about:
			'A transfer tax is charged to complete a sale of property from owner to another. Certification fee is collected for the issuance of certificate.',
		papers: [
			{
				text: 'Official Receipt of previous years or latest Property Tax Assessment',
				from: 'Owner’s Copy'
			},
			{
				text: 'Copy of Latest Tax Declaration of the Property',
				from: 'Office of the Municipal Assessor'
			},
			{ text: 'Absolute Deed of Sale', from: 'Owner’s Copy' }
		],
		steps: [
			{
				you: 'Proceed to Revenue Collection Clerk (RCC)',
				office: 'Verification, acceptance of payment and issuance of Official Receipt.'
			},
			{
				you: 'Wait for Transfer Fee Certificate for signature by Municipal Treasurer or representative.'
			},
			{ you: 'Receive original copy of the Certification duly signed by Municipal Treasurer.' }
		],
		fullTime: '5-15 minutes',
		fullFee: 'Depends on selling price or zonal/assessed value. ₱80 for certification.',
		by: 'Revenue Collection Clerks and other MTO Personnel',
		anchor: 'transfer-tax'
	},
	{
		id: 'abattoir-slaughter-of-hogs-or-cattle',
		name: 'Slaughter of hogs or cattle',
		title: 'Slaughtering of Livestocks (Hog, Cattle)',
		office: 'ABATTOIR',
		groups: ['farm', 'business'],
		time: 'About 3 hours 40 minutes',
		fee: 'By assessment',
		words: 'ihaw baboy baka meat lechon',
		about:
			'To provide service to those needing slaughtering of livestock and assure the public of safe and quality meat.',
		papers: [
			{ text: 'Animal health certificate', from: 'Municipal Agriculture Office' },
			{ text: 'Certificate of Ownership', from: 'Municipal Treasurer’s Office' },
			{ text: 'Certificate of Transfer for Large Animals', from: 'Municipal Treasurer’s Office' },
			{ text: 'Barangay Certification as to proof of ownership', from: 'Barangay' },
			{ text: 'Business Permit (for meat vendors)', from: 'Client to provide' }
		],
		steps: [
			{
				you: 'Proceed to the slaughterhouse and verbally request the slaughter service',
				office:
					'Interview clients regarding the kind of animal to slaughter and prepare the assessment report',
				time: '5 minutes',
				by: 'Meat Inspector on duty'
			},
			{
				you: 'Put the animal to the holding pen and present the required documents',
				office:
					'1. Check/verify the documents\n2. Conduct ante-mortem inspection\n3. Observe the animal and give butcher the go signal\n4. Perform the slaughtering procedure\n5. Conduct post-mortem examination\n6. Weighing and branding the carcass',
				time: '3 hours',
				by: 'Meat Inspector, Butcher'
			},
			{
				you: 'Pay the corresponding fee at the Municipal Treasury Office',
				office: 'Accept payment and provide the proof of payment/OR',
				time: '5 minutes',
				fee: 'Depends on assessment report',
				by: 'MTO Staff'
			},
			{
				you: 'Present the proof of payment and receive the carcasses and certificates',
				office:
					'1. Issue meat inspection certificate for good carcasses. Inform meat handler if condemned organs.\n2. Advise to proceed to dispatch area',
				time: '30 minutes',
				fee: 'Depends on assessment report',
				by: 'Meat Inspector, Butcher'
			}
		],
		who: 'Meat Vendors, Livestock Raisers, General Public',
		kind: 'Simple, G2C – Government to Citizen'
	},
	{
		id: 'market-stall-or-space-verification',
		name: 'Stall or space verification',
		title: 'Stall / Space Verification (For Business Permit Issuance)',
		office: 'market',
		groups: ['business'],
		time: '31 minutes',
		fee: 'Free',
		words: 'market vendor tindahan mercado',
		about:
			'Official verification process for market stallholders, vendors, and space lessees certifying compliance with tenancy, rental accounts, utility payments, and physical stall occupancy for business permit processing and renewal.',
		papers: [
			{
				text: 'Latest Business Permit (Original) (if applicable)',
				from: 'Client / Business Permit and Licensing Office (BPLO)'
			},
			{ text: 'DTI Registration (if applicable)', from: 'Department of Trade and Industry (DTI)' },
			{
				text: 'Official Receipt (OR) of Last Monthly Rental Paid',
				from: "Municipal Treasurer's Office (MTO)"
			},
			{
				text: 'Official Receipt (OR) of Last Electric / Water Bill Paid (if applicable)',
				from: 'Electric Utility / Water District / Market Admin'
			},
			{
				text: 'Existing Lease Contract (if applicable)',
				from: 'Municipal Market Office / Tenant Copy'
			},
			{
				text: 'New Lease Contract (if applicable)',
				from: 'Municipal Market Office / Municipal Mayor'
			},
			{
				text: 'Stall / Space Inspection Clearance (when required)',
				from: 'Municipal Market Office / Market Inspector'
			},
			{
				text: 'Other supporting documents (when applicable)',
				from: 'Meat Inspection, Sanitary Permit, or Client Documents'
			}
		],
		steps: [
			{
				you: 'Proceed to the Municipal Market Office and request Stall/Space Verification.',
				office: 'Receive the request and identify the stall/space to be verified.',
				time: '2 minutes',
				by: 'Market Office Personnel'
			},
			{
				you: 'Submit the required documents.',
				office: 'Check the completeness and validity of the submitted documents.',
				time: '5 minutes',
				by: 'Market Office Personnel'
			},
			{
				you: 'Provide the Stall No., Section, and Serial No., if available.',
				office: 'Verify the stall/space information against the official market records.',
				time: '5 minutes',
				by: 'Market Office Personnel'
			},
			{
				you: 'Allow inspection of the stall/space, when necessary.',
				office: 'Conduct actual inspection of the stall/space.',
				time: '10 minutes',
				by: 'Market Supervisor / Authorized Market Inspector'
			},
			{
				you: 'Wait for the verification result.',
				office: 'Evaluate the documents, market records, and inspection results.',
				time: '5 minutes',
				by: 'Market Supervisor'
			},
			{
				you: 'Receive the accomplished Stall/Space Verification Form.',
				office: 'Accomplish, sign, and release the Stall/Space Verification Form.',
				time: '3 minutes',
				by: 'Market Supervisor'
			},
			{
				you: 'Proceed to the BPLO for the succeeding Business Permit processing.',
				office: 'Refer the client to the BPLO.',
				time: '1 minute',
				by: 'Market Office Personnel'
			}
		],
		fullTime: '31 minutes',
		who: 'Market Stallholders, Market Vendors, Lessees, Authorized Occupants of Municipal Market Stalls / Spaces',
		kind: 'Simple, Government-to-Business (G2B)',
		anchor: 'stall-space-verification'
	},
	{
		id: 'gso-borrow-tents-chairs-or-a-sound-system',
		name: 'Borrow tents, chairs or a sound system',
		title: 'Borrowing of Equipment (Tents, Chairs, Sound System)',
		office: 'gso',
		groups: ['place'],
		time: '15 to 25 minutes',
		fee: 'Free for public use',
		words: 'event equipment party',
		about:
			'Official public assistance process for individuals, civic organizations, barangays, and offices requesting to borrow municipal government equipment, including tents, tables, chairs, and sound systems for sanctioned events and activities.',
		papers: [
			{
				text: 'Letter of Request detailing specific equipment, date, time, and venue',
				from: 'Client / Requesting Party'
			},
			{
				text: 'Valid Government-issued ID of the authorized requester / borrower',
				from: 'Client (Driver’s License, PhilID, Voter’s ID, etc.)'
			},
			{
				text: 'Accomplished GSO Borrower’s Slip (upon availability confirmation)',
				from: 'General Services Office (GSO)'
			},
			{
				text: 'Accomplished GSO Return Slip (upon return of equipment)',
				from: 'General Services Office (GSO)'
			}
		],
		steps: [
			{
				you: 'Submits Letter of Request detailing equipment, date, time, and venue.',
				office:
					'Receive letter, log in the incoming request registry, and check calendar schedule.',
				time: '5 minutes',
				by: 'Honeyline Soyosa (Focal Person / GSO Staff)'
			},
			{
				you: 'Bring the approved letter request to the GSO Office for verification of availability of Tents and equipment.',
				office:
					'Verify physical inventory and calendar availability of requested tents, chairs, or sound system.',
				time: '5 minutes',
				by: 'GSO Property Custodian / Operations Staff'
			},
			{
				you: 'If the equipment is available, fill out the Borrower’s Slip with full borrower details.',
				office:
					'Provide Borrower’s Slip, review condition of equipment, and log issuance in the property dispatch ledger.',
				time: '5 minutes',
				by: 'Honeyline Soyosa / GSO Operations Personnel'
			},
			{
				you: 'Upon returning the equipment, fill out the Return Slip and submit equipment for inspection.',
				office:
					'Inspect returned items for completeness and physical condition; sign and issue copy of Return Slip.',
				time: '10 minutes',
				by: 'GSO Property Custodian / Eugenio C. Ramos, Jr. (GSO Operation Manager)'
			}
		],
		fullTime: '15 – 25 minutes (subject to equipment availability)',
		fullFee: 'None (Free for public/community service)',
		who: 'Tanauan Residents & Community Groups, Barangay Officials & Councils, Civic & Religious Organizations, Public & Private Schools in Tanauan, Municipal Offices & Partner Agencies',
		kind: 'Simple, Government-to-Citizens (G2C), Government-to-Government (G2G)',
		note: 'In case of a lost or damaged Sound System, Tables and Chairs, the borrower/requesting party must replace or pay for the lost/damaged item/ s upon return.',
		anchor: 'equipment-borrowing'
	},
	{
		id: 'gso-reserve-a-venue',
		name: 'Reserve a venue',
		title:
			'Venue Request (Tanauan Amphitheater, Municipal and Presedencia Lobby, Tanauan Civic Center)',
		office: 'gso',
		groups: ['place'],
		time: '1 to 2 working days',
		fee: 'Free for public use',
		words: 'amphitheater civic center lobby event',
		about:
			'Official reservation and coordination process for utilizing major municipal public facilities and civic event venues in Tanauan, Leyte.',
		papers: [
			{
				text: 'Formal Letter of Request detailing activity purpose, date, time, expected attendees, and venue requested',
				from: 'Client / Event Organizer'
			},
			{
				text: 'Official Approval / Endorsement from the Office of the Municipal Mayor (Local Chief Executive)',
				from: 'Office of the Mayor'
			},
			{
				text: 'Official Receipt (OR) for rental/facility fee (if required for private/commercial use) (if applicable)',
				from: "Municipal Treasurer's Office (MTO)"
			},
			{
				text: 'Venue Clearance & Electrical/Sound Request Slip',
				from: 'General Services Office (GSO)'
			}
		],
		steps: [
			{
				you: 'Submits Letter of Request detailing date, time, and venue.',
				office: 'Provide initial calendar checking and guidance on Mayor endorsement.',
				time: '5 minutes',
				by: 'Honeyline Soyosa (Focal Person / GSO Staff)'
			},
			{
				you: 'Personally furnish a copy to the Office of the Mayor for approval of LCE (Local Chief Executive).',
				office: 'Office of the Mayor reviews request and issues executive approval/endorsement.',
				at: "Mayor's Office",
				time: '1 to 2 working days',
				by: 'Office of the Municipal Mayor / Executive Secretary'
			},
			{
				you: 'Present approved request letter to GSO for facility/equipment scheduling.',
				office:
					'Officially book slot in the Tanauan Civic Venues master calendar and assign maintenance/sound staff.',
				time: '10 minutes',
				by: 'Eugenio C. Ramos, Jr. (GSO Operation Manager)'
			},
			{
				you: 'Pay rental/facility fees (if required for private/commercial use) at the Treasury and present Official Receipt to GSO.',
				office:
					'Verify Official Receipt, confirm facility preparation, and issue Final Venue Clearance.',
				time: '10 minutes',
				fee: 'Per Municipal Revenue Code (if commercial)',
				by: "Municipal Treasurer's Office / GSO Staff"
			}
		],
		fullTime: '1 to 2 working days (subject to Mayor approval & calendar slot)',
		fullFee:
			'Free for official/public civic use; rental fees apply if required for private/commercial use pursuant to Municipal Tax Ordinance',
		who: 'Tanauan Citizens & Community Organizations, Non-Government Organizations (NGOs), Government Agencies & Local Offices, Private Entities & Commercial Event Organizers',
		kind: 'Complex, Government-to-Citizens (G2C), Government-to-Business (G2B), G2G',
		note: 'Approval from the Local Chief Executive (Municipal Mayor) is required before a venue date can be locked into the official calendar.',
		anchor: 'venue-request'
	}
];
