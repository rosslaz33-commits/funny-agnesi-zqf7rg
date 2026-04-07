import React, { useState, useEffect, useRef } from "react";

const ATTENDEES = [
  {
    first: "Sam",
    last: "Icasiano",
    email: "saicasiano@deloitte.com",
    room: "B",
  },
  { first: "Mike", last: "Callas", email: "mcallas@deloitte.com", room: "B" },
  { first: "Nikki", last: "Beck", email: "nibeck@deloitte.com", room: "C" },
  {
    first: "Courtney",
    last: "Sherman",
    email: "csherman@deloitte.com",
    room: "C",
  },
  {
    first: "Emily",
    last: "Schulte",
    email: "eschulte@deloitte.com",
    room: "C",
  },
  { first: "Ashwin", last: "Admala", email: "aadmala@deloitte.com", room: "F" },
  { first: "Amy", last: "Feirn", email: "afeirn@deloitte.com", room: "A" },
  { first: "Kristen", last: "Cove", email: "kcove@deloitte.com", room: "A" },
  { first: "Sean", last: "Daly", email: "sdaly@deloitte.com", room: "A" },
  { first: "Tarik", last: "Dudum", email: "tdudum@deloitte.com", room: "A" },
  {
    first: "Doug",
    last: "Beaudoin",
    email: "dbeaudoin@deloitte.com",
    room: "B",
  },
  { first: "Matt", last: "Wangard", email: "mwangard@deloitte.com", room: "B" },
  { first: "Ranjit", last: "Bawa", email: "rbawa@deloitte.com", room: "B" },
  {
    first: "Sathish",
    last: "Gopalaiah",
    email: "sathishtg@deloitte.com",
    room: "C",
  },
  { first: "Sanjay", last: "Behl", email: "sxbehl@deloitte.com", room: "C" },
  { first: "Mic", last: "Locker", email: "miclocker@deloitte.com", room: "D" },
  {
    first: "Christine",
    last: "Ahn",
    email: "chrisahn@deloitte.com",
    room: "D",
  },
  {
    first: "Kwasi",
    last: "Mitchell",
    email: "kwmitchell@deloitte.com",
    room: "D",
  },
  {
    first: "Michael",
    last: "Fernandez",
    email: "micfernandez@deloitte.com",
    room: "E",
  },
  { first: "Alice", last: "Kwan", email: "akwan@deloitte.com", room: "E" },
  {
    first: "Christina",
    last: "Dorfhuber",
    email: "cdorfhuber@deloitte.com",
    room: "F",
  },
  { first: "John", last: "Peirson", email: "jpeirson@deloitte.com", room: "F" },
  {
    first: "Nydia",
    last: "Clayton",
    email: "nclayton@deloitte.com",
    room: "F",
  },
  { first: "Rudy", last: "Kulas", email: "rkulas@deloitte.com", room: "A" },
  {
    first: "Bindu Madhava Rao",
    last: "Rayasam",
    email: "brayasam@deloitte.com",
    room: "A",
  },
  {
    first: "Alejandra",
    last: "Mac Farland",
    email: "almacfarland@deloitte.com",
    room: "A",
  },
  {
    first: "Akhil",
    last: "Chityal",
    email: "achityal@deloitte.com",
    room: "A",
  },
  { first: "Arun", last: "Raja", email: "arraja@deloitte.com", room: "A" },
  {
    first: "Ashish",
    last: "Jindal",
    email: "asjindal@deloitte.com",
    room: "A",
  },
  {
    first: "Atul",
    last: "Krishna",
    email: "atkrishna@deloitte.com",
    room: "A",
  },
  { first: "Bryce", last: "Metro", email: "bmetro@deloitte.com", room: "A" },
  { first: "Chris", last: "Gray", email: "chrgray@deloitte.com", room: "A" },
  { first: "Colin", last: "Booth", email: "cobooth@deloitte.com", room: "A" },
  {
    first: "Dhaval",
    last: "Thakkar",
    email: "dhathakkar@deloitte.com",
    room: "A",
  },
  { first: "Frances", last: "Symes", email: "fsymes@deloitte.com", room: "A" },
  {
    first: "Imogen",
    last: "Roberts",
    email: "imroberts@deloitte.com",
    room: "A",
  },
  { first: "Jeff", last: "Casullo", email: "jcasullo@deloitte.com", room: "A" },
  {
    first: "Jithin",
    last: "Ravishankar",
    email: "jravishankar@deloitte.com",
    room: "A",
  },
  {
    first: "Juan Manuel",
    last: "Garcia",
    email: "juanmagarcia@deloitte.com",
    room: "A",
  },
  { first: "Lauren", last: "Gaid", email: "lgaid@deloitte.com", room: "A" },
  {
    first: "Manish",
    last: "Thakur",
    email: "manthakur@deloitte.com",
    room: "A",
  },
  {
    first: "Marvin",
    last: "Martin",
    email: "marvmartin@deloitte.com",
    room: "A",
  },
  { first: "Manas", last: "Bhuyan", email: "mbhuyan@deloitte.com", room: "A" },
  { first: "Mike", last: "Ely", email: "mely@deloitte.com", room: "A" },
  {
    first: "Melanee",
    last: "Swanson",
    email: "meswanson@deloitte.com",
    room: "A",
  },
  {
    first: "Michael",
    last: "Mahoney",
    email: "mmahoney@deloitte.com",
    room: "A",
  },
  {
    first: "Mark",
    last: "Saltzman",
    email: "msaltzman@deloitte.com",
    room: "A",
  },
  { first: "Mark", last: "Starkey", email: "mstarkey@deloitte.com", room: "A" },
  { first: "Mumtaz", last: "Hasan", email: "muhasan@deloitte.com", room: "A" },
  {
    first: "Nishant",
    last: "Gupta",
    email: "nishangupta@deloitte.com",
    room: "A",
  },
  {
    first: "Peeyush",
    last: "Varadwaj",
    email: "pvaradwaj@deloitte.com",
    room: "A",
  },
  {
    first: "Rohit",
    last: "Agarwal",
    email: "rohagarwal@deloitte.com",
    room: "A",
  },
  { first: "Rosa", last: "Torres", email: "rostorres@deloitte.com", room: "A" },
  {
    first: "Saurabh",
    last: "Gupta",
    email: "saugupta@deloitte.com",
    room: "A",
  },
  { first: "Sid", last: "Dhapola", email: "sdhapola@deloitte.com", room: "A" },
  {
    first: "Shannon",
    last: "Tullar",
    email: "shanthomas@deloitte.com",
    room: "A",
  },
  {
    first: "Sharad",
    last: "Sharma",
    email: "sharadsharma@deloitte.com",
    room: "A",
  },
  { first: "Trinadha", last: "Kandi", email: "tkandi@deloitte.com", room: "A" },
  { first: "Zack", last: "Nowland", email: "znowland@deloitte.com", room: "A" },
  { first: "Andrew", last: "Coccia", email: "acoccia@deloitte.com", room: "A" },
  {
    first: "Dante",
    last: "Richardson",
    email: "dantrichardson@deloitte.com",
    room: "A",
  },
  {
    first: "Erich",
    last: "Lincoln",
    email: "elincoln@deloitte.com",
    room: "A",
  },
  {
    first: "Mark",
    last: "Williams",
    email: "markwilliams4@deloitte.com",
    room: "A",
  },
  {
    first: "Sandeep Kumar",
    last: "Singh",
    email: "sandeepkusingh@deloitte.com",
    room: "A",
  },
  { first: "Andrew", last: "Doonan", email: "adoonan@deloitte.com", room: "B" },
  {
    first: "David",
    last: "Nguyen",
    email: "davidnguyen@deloitte.com",
    room: "B",
  },
  { first: "Faris", last: "Naffaa", email: "fnaffaa@deloitte.com", room: "B" },
  {
    first: "Panchal",
    last: "Barua",
    email: "panbarua@deloitte.com",
    room: "B",
  },
  {
    first: "Sathish",
    last: "Mantha",
    email: "sathmantha@deloitte.com",
    room: "B",
  },
  {
    first: "Abhishek",
    last: "Chakraborty",
    email: "abhichakraborty@deloitte.com",
    room: "B",
  },
  {
    first: "Abhinav",
    last: "Singh",
    email: "abhinsingh@deloitte.com",
    room: "B",
  },
  { first: "Brett", last: "Buresh", email: "bburesh@deloitte.com", room: "B" },
  {
    first: "Chaka",
    last: "Wallace",
    email: "chawallace@deloitte.com",
    room: "B",
  },
  {
    first: "Tom",
    last: "Marchant",
    email: "tomarchant@deloitte.com",
    room: "B",
  },
  { first: "Dan", last: "De Majo", email: "ddemajo@deloitte.com", room: "B" },
  { first: "Farhan", last: "Mehta", email: "famehta@deloitte.com", room: "B" },
  {
    first: "Hari",
    last: "Kolavasi",
    email: "hkolavasi@deloitte.com",
    room: "B",
  },
  { first: "Jake", last: "Riley", email: "jakeriley@deloitte.com", room: "B" },
  {
    first: "John",
    last: "Cranfill",
    email: "jcranfill@deloitte.com",
    room: "B",
  },
  {
    first: "Juan",
    last: "Andrade",
    email: "juandrade@deloitte.com",
    room: "B",
  },
  { first: "Kate", last: "Shirey", email: "kshirey@deloitte.com", room: "B" },
  {
    first: "Michael",
    last: "Capozzi",
    email: "mcapozzi@deloitte.com",
    room: "B",
  },
  {
    first: "Mehul",
    last: "Patel",
    email: "mehulpatel@deloitte.com",
    room: "B",
  },
  {
    first: "Mark",
    last: "Smiljanic",
    email: "msmiljanic@deloitte.com",
    room: "B",
  },
  { first: "Norman", last: "Shelly", email: "nshelly@deloitte.com", room: "B" },
  {
    first: "Pankaj",
    last: "Kapoor",
    email: "pankajkapoor@deloitte.com",
    room: "B",
  },
  {
    first: "Surya",
    last: "Gunupudi",
    email: "sgunupudi@deloitte.com",
    room: "B",
  },
  {
    first: "Sidharth",
    last: "Singal",
    email: "sisingal@deloitte.com",
    room: "B",
  },
  {
    first: "Stephen",
    last: "Meganathan",
    email: "smeganathan@deloitte.com",
    room: "B",
  },
  {
    first: "Smriti",
    last: "Kewlani",
    email: "smkewlani@deloitte.com",
    room: "B",
  },
  { first: "Wendy", last: "Heller", email: "wheller@deloitte.com", room: "B" },
  {
    first: "Vissu",
    last: "Nittala",
    email: "vnittala@deloitte.com",
    room: "C",
  },
  {
    first: "Tushar",
    last: "Sangale",
    email: "tsangale@deloitte.com",
    room: "C",
  },
  {
    first: "Anand",
    last: "Krishnaswamy",
    email: "ankrishnaswamy@deloitte.com",
    room: "C",
  },
  {
    first: "Denise",
    last: "Simeone",
    email: "desimeone@deloitte.com",
    room: "C",
  },
  { first: "Hitesh", last: "Jhamb", email: "hjhamb@deloitte.com", room: "C" },
  { first: "Phuong", last: "Lecong", email: "plecong@deloitte.com", room: "C" },
  {
    first: "Steven",
    last: "Murray",
    email: "stevmurray@deloitte.com",
    room: "C",
  },
  {
    first: "Andras",
    last: "Fancsik",
    email: "afancsik@deloitte.com",
    room: "C",
  },
  { first: "Al", last: "Ferrer", email: "alferrer6@deloitte.com", room: "C" },
  { first: "Amith", last: "Mohan", email: "amimohan@deloitte.com", room: "C" },
  {
    first: "Cristina",
    last: "Sole",
    email: "crsoleperez@deloitte.com",
    room: "C",
  },
  {
    first: "Claudia",
    last: "Wierzbicki",
    email: "cwierzbicki@deloitte.com",
    room: "C",
  },
  { first: "Meredith", last: "Lind", email: "mlind@deloitte.com", room: "C" },
  {
    first: "Abhi",
    last: "Bhagavatula",
    email: "abhagavatula@deloitte.com",
    room: "C",
  },
  {
    first: "Ahmad",
    last: "Firdaus",
    email: "afirdaus@deloitte.com",
    room: "C",
  },
  {
    first: "Avik",
    last: "Neogy",
    email: "akumarneogy@deloitte.com",
    room: "C",
  },
  {
    first: "Andrew",
    last: "O'Shaughnessy",
    email: "aoshaughnessy@deloitte.com",
    room: "C",
  },
  { first: "Ashok", last: "Singla", email: "asingla@deloitte.com", room: "C" },
  {
    first: "Carey",
    last: "Ambrosetti",
    email: "cambrosetti@deloitte.com",
    room: "C",
  },
  { first: "Carrie", last: "Lace", email: "clace@deloitte.com", room: "C" },
  {
    first: "Gautam",
    last: "Mylavarapu",
    email: "gmylavarapu@deloitte.com",
    room: "C",
  },
  { first: "Guru", last: "Mishra", email: "gumishra@deloitte.com", room: "C" },
  {
    first: "David",
    last: "Lotterer",
    email: "dlotterer@deloitte.com",
    room: "C",
  },
  { first: "Debby", last: "Man", email: "dman@deloitte.com", room: "C" },
  { first: "Dan", last: "Sabido", email: "dsabido@deloitte.com", room: "C" },
  {
    first: "Emily",
    last: "Keglevic",
    email: "ekeglevic@deloitte.com",
    room: "C",
  },
  { first: "Gaurav", last: "Arora", email: "gaarora@deloitte.com", room: "C" },
  { first: "Geets", last: "Gupta", email: "gegupta@deloitte.com", room: "C" },
  {
    first: "Ganesh",
    last: "Koripella",
    email: "gkoripella@deloitte.com",
    room: "C",
  },
  {
    first: "Imran",
    last: "Chaugule",
    email: "ichaugule@deloitte.com",
    room: "C",
  },
  { first: "Mainak", last: "Shome", email: "mshome@deloitte.com", room: "C" },
  {
    first: "Jarred",
    last: "Arthur",
    email: "jaarthur@deloitte.com",
    room: "C",
  },
  {
    first: "Katie",
    last: "Flesner",
    email: "kflesner@deloitte.com",
    room: "C",
  },
  { first: "Mike", last: "Hendon", email: "mhendon@deloitte.com", room: "C" },
  { first: "Meghan", last: "Roeder", email: "mroeder@deloitte.com", room: "C" },
  { first: "Mike", last: "Selvage", email: "mselvage@deloitte.com", room: "C" },
  {
    first: "Preeti",
    last: "Mohinder",
    email: "pmohinder@deloitte.com",
    room: "C",
  },
  {
    first: "Marya",
    last: "Upchurch",
    email: "mupchurch@deloitte.com",
    room: "C",
  },
  {
    first: "Omkar",
    last: "Kawalekar",
    email: "okawalekar@deloitte.com",
    room: "C",
  },
  {
    first: "Phani",
    last: "Kidambi",
    email: "phkidambi@deloitte.com",
    room: "C",
  },
  {
    first: "Ricard M.",
    last: "Alonso",
    email: "rialonso@deloitte.com",
    room: "C",
  },
  {
    first: "Randeep",
    last: "Khaund",
    email: "rkhaund@deloitte.com",
    room: "C",
  },
  { first: "Rohit", last: "Taneja", email: "rtaneja@deloitte.com", room: "C" },
  {
    first: "Sai Kiran",
    last: "Kumar",
    email: "saikkumar@deloitte.com",
    room: "C",
  },
  {
    first: "Shannon",
    last: "Poynton",
    email: "shpoynton@deloitte.com",
    room: "C",
  },
  {
    first: "Stephanie",
    last: "Stadlin",
    email: "sstadlin@deloitte.com",
    room: "C",
  },
  {
    first: "Travis",
    last: "Smith",
    email: "travsmith@deloitte.com",
    room: "C",
  },
  {
    first: "Vijay",
    last: "Balasubramaniyan",
    email: "vbalasubramaniyan@deloitte.com",
    room: "C",
  },
  {
    first: "Vinoth",
    last: "Lingesan",
    email: "vlingesan@deloitte.com",
    room: "C",
  },
  { first: "Varun", last: "Madan", email: "vmadan@deloitte.com", room: "C" },
  {
    first: "Brent",
    last: "Smith",
    email: "brentsmith9@deloitte.com",
    room: "D",
  },
  { first: "Dmitry", last: "Grekov", email: "dgrekov@deloitte.com", room: "D" },
  { first: "Jared", last: "Maslak", email: "jmaslak@deloitte.com", room: "D" },
  {
    first: "Priyanka",
    last: "Upadhyay",
    email: "priyaupadhyay@deloitte.com",
    room: "D",
  },
  { first: "Sanjay", last: "Vineet", email: "svineet@deloitte.com", room: "D" },
  { first: "Ashish", last: "Rajan", email: "asrajan@deloitte.com", room: "D" },
  {
    first: "Claudio",
    last: "Gurrola",
    email: "cgurrola@deloitte.com",
    room: "D",
  },
  {
    first: "Ajith",
    last: "Krishnakumar",
    email: "ajkrishnakumar@deloitte.com",
    room: "D",
  },
  { first: "Ashish", last: "Jain", email: "asjain@deloitte.com", room: "D" },
  { first: "Dhaval", last: "Rawal", email: "drawal@deloitte.com", room: "D" },
  {
    first: "Chris",
    last: "Albrecht",
    email: "chalbrecht@deloitte.com",
    room: "D",
  },
  {
    first: "Eric",
    last: "Johnson",
    email: "ericjohnson4@deloitte.com",
    room: "D",
  },
  { first: "Doug", last: "Mesthos", email: "dmesthos@deloitte.com", room: "D" },
  {
    first: "Frank",
    last: "Albano",
    email: "falbanoiii@deloitte.com",
    room: "D",
  },
  {
    first: "Girish",
    last: "Srinivasan",
    email: "gsrinivasan@deloitte.com",
    room: "D",
  },
  {
    first: "Greg",
    last: "Stuckenschneider",
    email: "gstuckenschneider@deloitte.com",
    room: "D",
  },
  { first: "Indra", last: "Singh", email: "indrsingh@deloitte.com", room: "D" },
  { first: "Julie", last: "Luckey", email: "jluckey@deloitte.com", room: "D" },
  { first: "Karan", last: "Clair", email: "kclair@deloitte.com", room: "D" },
  {
    first: "Lilibeth",
    last: "Lejarde",
    email: "llejarde@deloitte.com",
    room: "D",
  },
  { first: "Manju", last: "Singh", email: "manjsingh@deloitte.com", room: "D" },
  { first: "Mike", last: "Figgins", email: "mfiggins@deloitte.com", room: "D" },
  { first: "Nate", last: "Drix", email: "ndrix@deloitte.com", room: "D" },
  {
    first: "Netaji",
    last: "Gummadi",
    email: "ngummadi@deloitte.com",
    room: "D",
  },
  {
    first: "Nandini",
    last: "Kalyanasundaram",
    email: "nkalyanasundaram@deloitte.com",
    room: "D",
  },
  { first: "Parker", last: "Hondel", email: "phondel@deloitte.com", room: "D" },
  {
    first: "Rohan",
    last: "Kamath",
    email: "rohkamath@deloitte.com",
    room: "D",
  },
  { first: "Ryan", last: "Ro", email: "ryro@deloitte.com", room: "D" },
  {
    first: "Saikat",
    last: "Mandal",
    email: "samandal@deloitte.com",
    room: "D",
  },
  {
    first: "Sarah",
    last: "Allen",
    email: "sarahallen@deloitte.com",
    room: "D",
  },
  {
    first: "Satish",
    last: "Balamugundan",
    email: "sbalamugundan@deloitte.com",
    room: "D",
  },
  { first: "Simon", last: "Jo", email: "sijo@deloitte.com", room: "D" },
  {
    first: "Sid",
    last: "Pinnamaneni",
    email: "sipinnamaneni@deloitte.com",
    room: "D",
  },
  { first: "Tim", last: "Altman", email: "taltman@deloitte.com", room: "D" },
  { first: "Tushar", last: "Sahney", email: "tsahney@deloitte.com", room: "D" },
  { first: "Urvi", last: "Dubey", email: "udubey@deloitte.com", room: "D" },
  {
    first: "Vijay",
    last: "Mavuduru",
    email: "vmavuduru@deloitte.com",
    room: "D",
  },
  {
    first: "Zach",
    last: "Faithful",
    email: "zafaithful@deloitte.com",
    room: "D",
  },
  { first: "Peter", last: "Fever", email: "pfever@deloitte.com", room: "E" },
  {
    first: "Carl",
    last: "Eisenmann",
    email: "ceisenmann@deloitte.com",
    room: "E",
  },
  { first: "David", last: "Varnum", email: "dvarnum@deloitte.com", room: "E" },
  { first: "Kristi", last: "Hamid", email: "krhamid@deloitte.com", room: "E" },
  {
    first: "Becca",
    last: "Goodyear",
    email: "rgoodyear@deloitte.com",
    room: "E",
  },
  {
    first: "Vishveshwara",
    last: "Vasa",
    email: "vvasa@deloitte.com",
    room: "E",
  },
  { first: "Anil", last: "Kolluri", email: "akolluri@deloitte.com", room: "E" },
  { first: "Gabriel", last: "Holtz", email: "gaholtz@deloitte.com", room: "E" },
  {
    first: "Himanshu",
    last: "Sharma",
    email: "himanshusharma@deloitte.com",
    room: "E",
  },
  { first: "Jeff", last: "LaBelle", email: "jlabelle@deloitte.com", room: "E" },
  {
    first: "Lindsay",
    last: "Phelps",
    email: "lphelps@deloitte.com",
    room: "E",
  },
  {
    first: "Marc",
    last: "Thompson",
    email: "marcthompson@deloitte.com",
    room: "E",
  },
  {
    first: "Anish",
    last: "Srivastava",
    email: "anissrivastava@deloitte.com",
    room: "E",
  },
  {
    first: "Anurag",
    last: "Dhingra",
    email: "anudhingra@deloitte.com",
    room: "E",
  },
  { first: "Anisha", last: "Sagi", email: "asagi@deloitte.com", room: "E" },
  { first: "Bill", last: "Dworsky", email: "bdworsky@deloitte.com", room: "E" },
  {
    first: "Raquel",
    last: "Gomez Sirera",
    email: "rgomezsirera@deloitte.com",
    room: "E",
  },
  {
    first: "Ben",
    last: "Krecidio",
    email: "bkrecidlo@deloitte.com",
    room: "E",
  },
  { first: "Brian", last: "Moon", email: "bmoon@deloitte.com", room: "E" },
  { first: "Chad", last: "Lackey", email: "chlackey@deloitte.com", room: "E" },
  {
    first: "Victor",
    last: "Avakian",
    email: "vavakian@deloitte.com",
    room: "E",
  },
  {
    first: "Vignesh",
    last: "Natarajan",
    email: "vkizhakkanjerinat@deloitte.com",
    room: "E",
  },
  {
    first: "Elizabeth",
    last: "Chodaczek",
    email: "echodaczek@deloitte.com",
    room: "E",
  },
  {
    first: "Georg",
    last: "Huettenegger",
    email: "ghuettenegger@deloitte.com",
    room: "E",
  },
  { first: "Yanning", last: "Sun", email: "yasun@deloitte.com", room: "E" },
  {
    first: "Gunnar",
    last: "Millier",
    email: "gmillier@deloitte.com",
    room: "E",
  },
  { first: "James", last: "Kocsi", email: "jakocsi@deloitte.com", room: "E" },
  { first: "Jason", last: "Hiquet", email: "jhiquet@deloitte.com", room: "E" },
  {
    first: "Kirti",
    last: "Sharma",
    email: "kirsharma@deloitte.com",
    room: "E",
  },
  { first: "Lauren", last: "Cloud", email: "lcloud@deloitte.com", room: "E" },
  {
    first: "Matt",
    last: "Henderson",
    email: "mathenderson@deloitte.com",
    room: "E",
  },
  { first: "Michael", last: "Ruiz", email: "miruiz@deloitte.com", room: "E" },
  {
    first: "Pardeep",
    last: "Sharma",
    email: "pardsharma@deloitte.com",
    room: "E",
  },
  {
    first: "Rishi",
    last: "Vasudeva",
    email: "rivasudeva@deloitte.com",
    room: "E",
  },
  { first: "Scott", last: "Zucker", email: "szucker@deloitte.com", room: "E" },
  { first: "Bridget", last: "Xue", email: "yuxue@deloitte.com", room: "E" },
  {
    first: "Zach",
    last: "Pettengill",
    email: "zpettengill@deloitte.com",
    room: "E",
  },
  { first: "Zach", last: "Rhodes", email: "zrhodes@deloitte.com", room: "E" },
  { first: "Shawn", last: "Mascia", email: "smascia@deloitte.com", room: "E" },
  { first: "Enad", last: "Faraj", email: "efaraj@deloitte.com", room: "F" },
  {
    first: "Ashok",
    last: "Hameermul",
    email: "ahameermul@deloitte.com",
    room: "F",
  },
  {
    first: "Ben",
    last: "Sprague",
    email: "bensprague@deloitte.com",
    room: "F",
  },
  {
    first: "Brad",
    last: "Hastings",
    email: "bhastings@deloitte.com",
    room: "F",
  },
  {
    first: "Mike",
    last: "Agdanowski",
    email: "magdanowski@deloitte.com",
    room: "F",
  },
  {
    first: "Christen",
    last: "Thomas",
    email: "chrithomas@deloitte.com",
    room: "F",
  },
  { first: "Craig", last: "Logan", email: "crlogan@deloitte.com", room: "F" },
  { first: "Dave", last: "Hope", email: "dahope@deloitte.com", room: "F" },
  { first: "Dan", last: "Adams", email: "daniadams@deloitte.com", room: "F" },
  { first: "Emily", last: "Yee", email: "emyee@deloitte.com", room: "F" },
  {
    first: "Gautam",
    last: "Awatramani",
    email: "gawatramani@deloitte.com",
    room: "F",
  },
  { first: "Jason", last: "March", email: "jamarch@deloitte.com", room: "F" },
  {
    first: "Jamie",
    last: "Dumstorff",
    email: "jdumstorff@deloitte.com",
    room: "F",
  },
  {
    first: "Jordy",
    last: "Scholhamer",
    email: "jscholhamer@deloitte.com",
    room: "F",
  },
  {
    first: "Krishnan",
    last: "Pattiyil",
    email: "kpattiyil@deloitte.com",
    room: "F",
  },
  { first: "Ken", last: "Sessums", email: "ksessums@deloitte.com", room: "F" },
  { first: "Lauren", last: "Begley", email: "lbegley@deloitte.com", room: "F" },
  {
    first: "Mike",
    last: "Chernysh",
    email: "mchernysh@deloitte.com",
    room: "F",
  },
  {
    first: "Michael",
    last: "Walsh",
    email: "micwalsh@deloitte.com",
    room: "F",
  },
  { first: "Missy", last: "Pinney", email: "mpinney@deloitte.com", room: "F" },
  {
    first: "Naman",
    last: "Chaurasia",
    email: "nchaurasia@deloitte.com",
    room: "F",
  },
  {
    first: "Natalie",
    last: "Morrozoff",
    email: "nmorrozoff@deloitte.com",
    room: "F",
  },
  { first: "Poonam", last: "Patole", email: "pbali@deloitte.com", room: "F" },
  { first: "Rafi", last: "Lav", email: "raflav@deloitte.com", room: "F" },
  { first: "Ruma", last: "Gomes", email: "rugomes@deloitte.com", room: "F" },
  {
    first: "Sathish",
    last: "Jayakumar",
    email: "satjayakumar@deloitte.com",
    room: "F",
  },
  {
    first: "Sen",
    last: "Muthusamy",
    email: "senmuthusamy@deloitte.com",
    room: "F",
  },
  {
    first: "Siddharth",
    last: "Agarwal",
    email: "sidagarwal@deloitte.com",
    room: "F",
  },
  { first: "Tory", last: "DeLong", email: "tdelong@deloitte.com", room: "F" },
  { first: "Vipul", last: "Mehta", email: "vipumehta@deloitte.com", room: "F" },
  { first: "Adam", last: "Israel", email: "adisrael@deloitte.com", room: "C" },
  { first: "Nitin", last: "Mittal", email: "nmittal@deloitte.com", room: "C" },
  { first: "Guarav", last: "Kumar", email: "gukumar@deloitte.com", room: "E" },
  {
    first: "Betsy",
    last: "Besanceney",
    email: "bbesanceney@deloitte.com",
    room: "A",
  },
  { first: "Melissa", last: "Dorko", email: "mdorko@deloitte.com", room: "A" },
  {
    first: "Jonathan",
    last: "Ankney",
    email: "jankney@deloitte.com",
    room: "C",
  },
  {
    first: "Tina",
    last: "Trabucco",
    email: "ttrabucco@deloitte.com",
    room: "C",
  },
  {
    first: "Ayan",
    last: "Chatterjee",
    email: "aychatterjee@deloitte.com",
    room: "D",
  },
  {
    first: "Jennifer",
    last: "Cherry",
    email: "jcherry@deloitte.com",
    room: "D",
  },
  { first: "Brian", last: "Clay", email: "bclay@deloitte.com", room: "E" },
  {
    first: "Glen",
    last: "Rodrigues",
    email: "grodrigues@deloitte.com",
    room: "E",
  },
  { first: "Liliana", last: "Robu", email: "lrobu@deloitte.com", room: "E" },
  {
    first: "Madeline",
    last: "Harrell",
    email: "mharrell@deloitte.com",
    room: "E",
  },
  {
    first: "Nicole",
    last: "Moffett",
    email: "nmoffett@deloitte.com",
    room: "E",
  },
  {
    first: "Michael",
    last: "Gretzcko",
    email: "mgretczko@deloitte.com",
    room: "A",
  },
  {
    first: "Carolyn",
    last: "D'Amico",
    email: "cdamico@deloitte.com",
    room: "F",
  },
  {
    first: "Sam",
    last: "Kapreilian",
    email: "skapreilian@deloitte.com",
    room: "F",
  },
  {
    first: "Chris",
    last: "Holland",
    email: "cholland@deloitte.com",
    room: "A",
  },
  {
    first: "Chip",
    last: "Kleinheksel",
    email: "ckleinheksel@deloitte.com",
    room: "A",
  },
  { first: "Chris", last: "Winn", email: "cwinn@deloitte.com", room: "A" },
  { first: "Katie", last: "Dye", email: "kdye@deloitte.com", room: "A" },
  {
    first: "Mehdi",
    last: "Houdaigui",
    email: "mhoudaigui@deloitte.com",
    room: "A",
  },
  { first: "Nathan", last: "Sloan", email: "nsloan@deloitte.com", room: "A" },
  {
    first: "Siva",
    last: "Paramasivam",
    email: "sparamasivam@deloitte.com",
    room: "A",
  },
  { first: "Sameer", last: "Rewal", email: "srewal@deloitte.com", room: "A" },
  {
    first: "Tiffany",
    last: "Mawhinney",
    email: "tmawhinney@deloitte.com",
    room: "A",
  },
  {
    first: "Vikram",
    last: "Kunchala",
    email: "vkunchala@deloitte.com",
    room: "A",
  },
  { first: "KK", last: "Dave", email: "kdave@deloitte.com", room: "A" },
  { first: "Kim", last: "Frazier", email: "kfrazier@deloitte.com", room: "A" },
  {
    first: "Christina",
    last: "Bieniek",
    email: "cbieniek@deloitte.com",
    room: "A",
  },
  {
    first: "Tom",
    last: "Zipprich",
    email: "tzipprich@deloitte.com",
    room: "A",
  },
  {
    first: "Wout",
    last: "Vandegaer",
    email: "wovandegaer@deloitte.com",
    room: "A",
  },
  { first: "Elaine", last: "Avin", email: "eliao@deloitte.com", room: "A" },
  {
    first: "Jamie",
    last: "Robinson",
    email: "jamirobinson@deloitte.com",
    room: "A",
  },
  {
    first: "Kristen",
    last: "Stuart",
    email: "kstuart@deloitte.com",
    room: "A",
  },
  { first: "Rachel", last: "Smeak", email: "rsmeak@deloitte.com", room: "A" },
  { first: "Chetan", last: "Jain", email: "cjain@deloitte.com", room: "B" },
  { first: "Kraig", last: "Eaton", email: "keaton@deloitte.com", room: "B" },
  {
    first: "Minal",
    last: "Deshpande",
    email: "mdeshpande@deloitte.com",
    room: "B",
  },
  {
    first: "Michael",
    last: "Griffiths",
    email: "mgriffiths@deloitte.com",
    room: "B",
  },
  { first: "Ram", last: "Chandel", email: "rchandel@deloitte.com", room: "B" },
  {
    first: "Subbu",
    last: "Kambhampati",
    email: "skambhampati@deloitte.com",
    room: "B",
  },
  { first: "Tom", last: "McAleer", email: "tmcaleer@deloitte.com", room: "B" },
  { first: "Bill", last: "Briggs", email: "wbriggs@deloitte.com", room: "B" },
  {
    first: "Amolika",
    last: "Phadke",
    email: "amophadke@deloitte.com",
    room: "B",
  },
  { first: "Adnan", last: "Amjad", email: "aamjad@deloitte.com", room: "B" },
  {
    first: "Jeff",
    last: "Kennedy",
    email: "jefkennedy@deloitte.com",
    room: "B",
  },
  { first: "Kevin", last: "Heckel", email: "kheckel@deloitte.com", room: "B" },
  { first: "Kush", last: "Singh", email: "kussingh@deloitte.com", room: "B" },
  { first: "Shay", last: "Eliaz", email: "seliaz@deloitte.com", room: "B" },
  { first: "Sharon", last: "Chand", email: "shchand@deloitte.com", room: "B" },
  { first: "Jian", last: "Wei", email: "jianwei@deloitte.com", room: "B" },
  { first: "Justin", last: "Silber", email: "jsilber@deloitte.com", room: "B" },
  {
    first: "Michelle",
    last: "Behnke",
    email: "mbehnke@deloitte.com",
    room: "B",
  },
  { first: "Mo", last: "Reynolds", email: "mreynolds@deloitte.com", room: "B" },
  {
    first: "Kashif",
    last: "Rahamatullah",
    email: "krahamatullah@deloitte.com",
    room: "C",
  },
  {
    first: "Manoj",
    last: "Suvarna",
    email: "manojsuvarna@deloitte.com",
    room: "C",
  },
  { first: "Abby", last: "Levine", email: "ablevine@deloitte.com", room: "C" },
  { first: "Amy", last: "Kroll", email: "amykroll@deloitte.com", room: "C" },
  {
    first: "Brett",
    last: "Davis",
    email: "brettdavis@deloitte.com",
    room: "C",
  },
  { first: "Diane", last: "Ma", email: "dima@deloitte.com", room: "C" },
  {
    first: "Dimple",
    last: "Thomas",
    email: "dimthomas@deloitte.com",
    room: "C",
  },
  { first: "Jonathan", last: "Lo", email: "jblo@deloitte.com", room: "C" },
  {
    first: "Jennifer",
    last: "Brown",
    email: "jennibrown@deloitte.com",
    room: "C",
  },
  { first: "Tim", last: "Hertzig", email: "thertzig@deloitte.com", room: "C" },
  {
    first: "Traci",
    last: "Prevost",
    email: "tprevost@deloitte.com",
    room: "C",
  },
  {
    first: "Abdi",
    last: "Goodarzi",
    email: "agoodarzi@deloitte.com",
    room: "C",
  },
  {
    first: "Jerry",
    last: "Hoberman",
    email: "jhoberman@deloitte.com",
    room: "C",
  },
  {
    first: "Rajeev",
    last: "Vasudeva",
    email: "rvasudeva@deloitte.com",
    room: "C",
  },
  { first: "So", last: "Chan", email: "sochan1@deloitte.com", room: "C" },
  {
    first: "Simona",
    last: "Spelman",
    email: "sspelman@deloitte.com",
    room: "C",
  },
  { first: "Vishal", last: "Sharma", email: "vsharma@deloitte.com", room: "C" },
  {
    first: "Amelia",
    last: "Boisseau",
    email: "aboisseau@deloitte.com",
    room: "D",
  },
  { first: "Doug", last: "Shoupp", email: "dshoupp@deloitte.com", room: "D" },
  {
    first: "Dave",
    last: "Dawson",
    email: "davedawson@deloitte.com",
    room: "D",
  },
  {
    first: "Karl",
    last: "Rupilius",
    email: "krupilius@deloitte.com",
    room: "D",
  },
  {
    first: "Pavel",
    last: "Krumkachev",
    email: "pkrumkachev@deloitte.com",
    room: "D",
  },
  {
    first: "Stephanie",
    last: "Arnette",
    email: "sarnette@deloitte.com",
    room: "D",
  },
  { first: "Todd", last: "DeBasio", email: "tdebasio@deloitte.com", room: "D" },
  {
    first: "Pooja",
    last: "Bhaumik",
    email: "pbhaumik@deloitte.com",
    room: "D",
  },
  { first: "Adrian", last: "Tay", email: "adtay@deloitte.com", room: "D" },
  { first: "Anne", last: "Kwan", email: "annkwan@deloitte.com", room: "D" },
  { first: "Adam", last: "Reilly", email: "areilly@deloitte.com", room: "D" },
  {
    first: "Srivats",
    last: "Srinivasan",
    email: "srisrinivasan@deloitte.com",
    room: "D",
  },
  {
    first: "JB",
    last: "McGinnis",
    email: "jbmcginnis@deloitte.com",
    room: "D",
  },
  {
    first: "Faruk",
    last: "Muratovic",
    email: "famuratovic@deloitte.com",
    room: "D",
  },
  { first: "Jana", last: "Arbanas", email: "jarbanas@deloitte.com", room: "D" },
  {
    first: "Jishnu",
    last: "Mullick",
    email: "jmullick@deloitte.com",
    room: "D",
  },
  {
    first: "Jonathan",
    last: "Pearce",
    email: "jrpearce@deloitte.com",
    room: "D",
  },
  { first: "Miles", last: "Ewing", email: "miewing@deloitte.com", room: "D" },
  {
    first: "Jason",
    last: "Eichenholz",
    email: "jeichenholz@deloitte.com",
    room: "D",
  },
  { first: "Jodie", last: "Stahly", email: "jstahly@deloitte.com", room: "D" },
  {
    first: "Giri",
    last: "Chandramohan",
    email: "schandramohan@deloitte.com",
    room: "D",
  },
  { first: "Tim", last: "Smith", email: "timsmith6@deloitte.com", room: "D" },
  { first: "JT", last: "Woodson", email: "jtwoodson@deloitte.com", room: "D" },
  {
    first: "Amit",
    last: "Chaudhary",
    email: "achaudhary@deloitte.com",
    room: "E",
  },
  { first: "Akash", last: "Tayal", email: "aktayal@deloitte.com", room: "E" },
  { first: "Alex", last: "Brady", email: "alebrady@deloitte.com", room: "E" },
  { first: "Alexey", last: "Surkov", email: "asurkov@deloitte.com", room: "E" },
  { first: "Brian", last: "Frank", email: "bfrank@deloitte.com", room: "E" },
  {
    first: "Chris",
    last: "Thomas",
    email: "chrthomas@deloitte.com",
    room: "E",
  },
  { first: "Joe", last: "Cody", email: "jcody@deloitte.com", room: "E" },
  {
    first: "Blair",
    last: "Moldoff",
    email: "bmoldoff@deloitte.com",
    room: "E",
  },
  { first: "Jon", last: "Guerena", email: "jguerena@deloitte.com", room: "E" },
  { first: "Jeff", last: "Wordham", email: "jwordham@deloitte.com", room: "E" },
  { first: "Mo", last: "Vakili", email: "mvakili@deloitte.com", room: "E" },
  {
    first: "Parth",
    last: "Patwari",
    email: "ppatwari@deloitte.com",
    room: "E",
  },
  {
    first: "Vijaya",
    last: "Bommireddipalli",
    email: "vibommireddipalli@deloitte.com",
    room: "E",
  },
  { first: "Dounia", last: "Senawi", email: "dsenawi@deloitte.com", room: "E" },
  {
    first: "Gina",
    last: "Primeaux",
    email: "gprimeaux@deloitte.com",
    room: "E",
  },
  {
    first: "Jason",
    last: "Salzetti",
    email: "jsalzetti@deloitte.com",
    room: "E",
  },
  {
    first: "Chad",
    last: "Veldhuizen",
    email: "cveldhuizen@deloitte.com",
    room: "E",
  },
  { first: "Edward", last: "Majors", email: "emajors@deloitte.com", room: "E" },
  {
    first: "Lauren",
    last: "Hughes",
    email: "laurenhughes@deloitte.com",
    room: "E",
  },
  {
    first: "Kevin",
    last: "Laughridge",
    email: "klaughridge@deloitte.com",
    room: "E",
  },
  { first: "Matt", last: "David", email: "mdavid@deloitte.com", room: "E" },
  { first: "Roland", last: "Baroni", email: "rbaroni@deloitte.com", room: "E" },
  {
    first: "Tyson",
    last: "Thedinger",
    email: "tthedinger@deloitte.com",
    room: "E",
  },
  { first: "Kelly", last: "Herod", email: "keherod@deloitte.com", room: "A" },
  { first: "Kate", last: "Ferrara", email: "kferrara@deloitte.com", room: "A" },
  { first: "Matthew", last: "Usdin", email: "musdin@deloitte.com", room: "A" },
  { first: "Andrea", last: "Bell", email: "anbell@deloitte.com", room: "A" },
  {
    first: "Armando",
    last: "Betancourt",
    email: "arbetancourt@deloitte.com",
    room: "A",
  },
  {
    first: "Danielle",
    last: "Hawkins",
    email: "dahawkins@deloitte.com",
    room: "A",
  },
  { first: "Dan", last: "Kinzler", email: "dkinzler@deloitte.com", room: "A" },
  { first: "Doug", last: "Oliver", email: "doliver@deloitte.com", room: "A" },
  { first: "Holly", last: "Tucker", email: "htucker@deloitte.com", room: "A" },
  { first: "Jon", last: "Yoo", email: "jonyoo@deloitte.com", room: "A" },
  { first: "Madhu", last: "Akula", email: "lakula@deloitte.com", room: "A" },
  {
    first: "Lisa",
    last: "Walker",
    email: "lisawalker@deloitte.com",
    room: "A",
  },
  {
    first: "Michael",
    last: "Jeschke",
    email: "mjeschke@deloitte.com",
    room: "A",
  },
  { first: "Mike", last: "Daher", email: "mdaher@deloitte.com", room: "A" },
  {
    first: "Vivekanand",
    last: "Sawant",
    email: "vsawant@deloitte.com",
    room: "A",
  },
  {
    first: "Madhav",
    last: "Mullapudi",
    email: "mmullapudi@deloitte.com",
    room: "A",
  },
  {
    first: "Yogesh",
    last: "Goswami",
    email: "ygoswami@deloitte.com",
    room: "A",
  },
  {
    first: "Marlin",
    last: "Metzger",
    email: "mmetzger@deloitte.com",
    room: "A",
  },
  { first: "Amy", last: "Donovan", email: "akdonovan@deloitte.com", room: "B" },
  { first: "Scott", last: "Mager", email: "smager@deloitte.com", room: "B" },
  {
    first: "Sundhar",
    last: "Sekhar",
    email: "ssekhar@deloitte.com",
    room: "B",
  },
  {
    first: "Ajai",
    last: "Vasudevan",
    email: "ajavasudevan@deloitte.com",
    room: "B",
  },
  { first: "Ashish", last: "Midha", email: "amidha@deloitte.com", room: "B" },
  {
    first: "Daniel",
    last: "Bolgren",
    email: "dbolgren@deloitte.com",
    room: "B",
  },
  {
    first: "Damon",
    last: "Vaccaro",
    email: "dvaccaro@deloitte.com",
    room: "B",
  },
  {
    first: "Dave",
    last: "Yankovitz",
    email: "dyankovitz@deloitte.com",
    room: "B",
  },
  {
    first: "Kevin",
    last: "Brannon",
    email: "kbrannon@deloitte.com",
    room: "B",
  },
  {
    first: "Marty",
    last: "Brotschul",
    email: "martinbrotschul@deloitte.com",
    room: "B",
  },
  {
    first: "Michael",
    last: "Cleveland",
    email: "mcleveland@deloitte.com",
    room: "B",
  },
  { first: "Rick", last: "Carr", email: "ricarr@deloitte.com", room: "B" },
  {
    first: "Steve",
    last: "Shepley",
    email: "sshepley@deloitte.com",
    room: "B",
  },
  { first: "Vinay", last: "Haria", email: "vharia@deloitte.com", room: "B" },
  {
    first: "Zillah",
    last: "Austin",
    email: "ziaustin@deloitte.com",
    room: "B",
  },
  {
    first: "Vidhya",
    last: "Visweswarababu",
    email: "svisweswarababu@deloitte.com",
    room: "B",
  },
  { first: "Ben", last: "Dollar", email: "bdollar@deloitte.com", room: "B" },
  { first: "Diksha", last: "Dehal", email: "ddehal@deloitte.com", room: "C" },
  { first: "Eric", last: "Dzepina", email: "edzepina@deloitte.com", room: "C" },
  { first: "Rich", last: "Nanda", email: "rnanda@deloitte.com", room: "C" },
  {
    first: "Suniti",
    last: "Narasimhan",
    email: "sunarasimhan@deloitte.com",
    room: "C",
  },
  { first: "Carl", last: "Engle", email: "cengle@deloitte.com", room: "C" },
  {
    first: "Caleb",
    last: "Longenberger",
    email: "clongenberger@deloitte.com",
    room: "C",
  },
  { first: "Elaine", last: "Loo", email: "eloo@deloitte.com", room: "C" },
  { first: "Hashim", last: "Simjee", email: "hsimjee@deloitte.com", room: "C" },
  { first: "John", last: "Conrad", email: "jconrad@deloitte.com", room: "C" },
  { first: "Jim", last: "Zhu", email: "jimzhu@deloitte.com", room: "C" },
  { first: "Randy", last: "Bush", email: "jrbush@deloitte.com", room: "C" },
  {
    first: "Kulleni",
    last: "Gebreyes",
    email: "kugebreyes@deloitte.com",
    room: "C",
  },
  { first: "Leslie", last: "Read", email: "lread@deloitte.com", room: "C" },
  {
    first: "Lindsay",
    last: "Scollin",
    email: "lscollin@deloitte.com",
    room: "C",
  },
  {
    first: "Mathias",
    last: "Cousin",
    email: "mcousin@deloitte.com",
    room: "C",
  },
  { first: "Matt", last: "Kaye", email: "mkaye@deloitte.com", room: "C" },
  {
    first: "Michael",
    last: "Stephan",
    email: "mstephan@deloitte.com",
    room: "C",
  },
  {
    first: "Temano",
    last: "Shurland",
    email: "tshurland@deloitte.com",
    room: "C",
  },
  { first: "Jerry", last: "Bruno", email: "jerbruno@deloitte.com", room: "C" },
  { first: "Pete", last: "Lyons", email: "plyons@deloitte.com", room: "C" },
  { first: "Vivek", last: "Pai", email: "vivepai@deloitte.com", room: "C" },
  {
    first: "Christina",
    last: "De Jong",
    email: "christinadejong@deloitte.com",
    room: "D",
  },
  { first: "Deron", last: "Weston", email: "dweston@deloitte.com", room: "D" },
  { first: "Seema", last: "Pajula", email: "spajula@deloitte.com", room: "D" },
  {
    first: "Brian",
    last: "Campbell",
    email: "briacampbell@deloitte.com",
    room: "D",
  },
  {
    first: "Charmaine",
    last: "Wilson",
    email: "ckwilson@deloitte.com",
    room: "D",
  },
  {
    first: "China",
    last: "Widener",
    email: "cwidener@deloitte.com",
    room: "D",
  },
  { first: "Dennis", last: "Ortiz", email: "deortiz@deloitte.com", room: "D" },
  {
    first: "Dana",
    last: "Swanson Switzer",
    email: "dswansonswitzer@deloitte.com",
    room: "D",
  },
  { first: "Iain", last: "Bamford", email: "ibamford@deloitte.com", room: "D" },
  { first: "Jag", last: "Bandla", email: "jbandla@deloitte.com", room: "D" },
  { first: "Martin", last: "Kamen", email: "mkamen@deloitte.com", room: "D" },
  { first: "Maunil", last: "Mehta", email: "mmehta@deloitte.com", room: "D" },
  {
    first: "Scott",
    last: "Lippstreu",
    email: "slippstreu@deloitte.com",
    room: "D",
  },
  { first: "Ajit", last: "Kumar", email: "ajkumar@deloitte.com", room: "D" },
  { first: "Danny", last: "Ledger", email: "dledger@deloitte.com", room: "D" },
  {
    first: "Steve",
    last: "Fineberg",
    email: "sfineberg@deloitte.com",
    room: "D",
  },
  { first: "Ryan", last: "Jones", email: "rcjones@deloitte.com", room: "D" },
  { first: "Asi", last: "Klein", email: "asklein@deloitte.com", room: "E" },
  { first: "Kevin", last: "Ruhl", email: "kruhl@deloitte.com", room: "E" },
  { first: "Satya", last: "Roddam", email: "sroddam@deloitte.com", room: "E" },
  { first: "Arun", last: "Natesan", email: "anatesan@deloitte.com", room: "F" },
  { first: "Aditya", last: "Kapur", email: "adkapur@deloitte.com", room: "E" },
  { first: "Doug", last: "Welch", email: "dougwelch@deloitte.com", room: "E" },
  {
    first: "Kalyan",
    last: "Rajendra Prasad Goparaju",
    email: "grajendraprasad@deloitte.com",
    room: "E",
  },
  { first: "Alex", last: "Mirkow", email: "amirkow@deloitte.com", room: "F" },
  { first: "Joseph", last: "Alt", email: "jalt@deloitte.com", room: "E" },
  { first: "John", last: "Matley", email: "jmatley@deloitte.com", room: "E" },
  {
    first: "Killian",
    last: "Norvell",
    email: "knorvell@deloitte.com",
    room: "E",
  },
  { first: "Adi", last: "Padha", email: "apadha@deloitte.com", room: "F" },
  { first: "Manav", last: "Dange", email: "mdange@deloitte.com", room: "E" },
  {
    first: "Margie",
    last: "Painter",
    email: "mpainter@deloitte.com",
    room: "E",
  },
  {
    first: "Sri",
    last: "Gopalakrishnan",
    email: "sgopalakrishnan@deloitte.com",
    room: "E",
  },
  {
    first: "Shalini",
    last: "Bhatia",
    email: "shabhatia@deloitte.com",
    room: "E",
  },
  { first: "Vik", last: "Bhat", email: "vbhat@deloitte.com", room: "E" },
  {
    first: "Venki",
    last: "Seshaadri",
    email: "vseshaadri@deloitte.com",
    room: "E",
  },
  { first: "Roland", last: "Waz", email: "rwaz@deloitte.com", room: "E" },
  { first: "Vidya", last: "Arun", email: "varun@deloitte.com", room: "E" },
  {
    first: "Jeff",
    last: "Bradfield",
    email: "jbradfield@deloitte.com",
    room: "F",
  },
  {
    first: "Jennifer",
    last: "Walcott",
    email: "jwalcott@deloitte.com",
    room: "F",
  },
  { first: "Lindsay", last: "Hough", email: "lhough@deloitte.com", room: "F" },
  { first: "Vin", last: "Gupta", email: "vinegupta@deloitte.com", room: "F" },
  {
    first: "Brian",
    last: "Siegel",
    email: "brisiegel@deloitte.com",
    room: "F",
  },
  { first: "Bard", last: "Woltman", email: "bwoltman@deloitte.com", room: "F" },
  {
    first: "Chad",
    last: "Firestone",
    email: "cfirestone@deloitte.com",
    room: "F",
  },
  {
    first: "Chris",
    last: "Rose",
    email: "christopherrose@deloitte.com",
    room: "F",
  },
  { first: "Chih-Wei", last: "Yi", email: "cyi@deloitte.com", room: "F" },
  {
    first: "Anand",
    last: "Prithviraj",
    email: "aprithviraj@deloitte.com",
    room: "D",
  },
  {
    first: "David",
    last: "Friedman",
    email: "davfriedman@deloitte.com",
    room: "F",
  },
  { first: "Aman", last: "Vij", email: "avij@deloitte.com", room: "F" },
  { first: "Chris", last: "May", email: "chrismay@deloitte.com", room: "E" },
  {
    first: "Ed",
    last: "Van Buren",
    email: "emvanburen@deloitte.com",
    room: "F",
  },
  { first: "Jen", last: "Toole", email: "jtoole@deloitte.com", room: "F" },
  { first: "Joe", last: "Labrie", email: "jlabrie@deloitte.com", room: "F" },
  {
    first: "Jason",
    last: "Wainstein",
    email: "jwainstein@deloitte.com",
    room: "F",
  },
  { first: "Kenny", last: "Smith", email: "kensmith@deloitte.com", room: "F" },
  { first: "Kristine", last: "Korva", email: "kkorva@deloitte.com", room: "F" },
  {
    first: "Kathleen",
    last: "Purtill",
    email: "kpurtill@deloitte.com",
    room: "F",
  },
  { first: "Kunal", last: "Shah", email: "kunalshah@deloitte.com", room: "F" },
  { first: "Mark", last: "Nace", email: "mnace@deloitte.com", room: "F" },
  { first: "Pat", last: "Howard", email: "pahoward@deloitte.com", room: "F" },
  { first: "PJ", last: "Rivera", email: "privera@deloitte.com", room: "F" },
  { first: "Sanjay", last: "Shah", email: "sashah@deloitte.com", room: "F" },
  { first: "Eric", last: "Bowman", email: "ebowman@deloitte.com", room: "F" },
  { first: "Eric", last: "Bristow", email: "ebristow@deloitte.com", room: "F" },
  { first: "Heidi", last: "Green", email: "hegreen@deloitte.com", room: "F" },
  { first: "Walter", last: "Porter", email: "wporter@deloitte.com", room: "F" },
  {
    first: "Jason",
    last: "Campbell",
    email: "jascampbell@deloitte.com",
    room: "F",
  },
  {
    first: "Kavitha",
    last: "Prabhakar",
    email: "kprabhakar@deloitte.com",
    room: "F",
  },
  {
    first: "Benush",
    last: "Venugopal",
    email: "bvenugopal@deloitte.com",
    room: "F",
  },
  {
    first: "Mark",
    last: "Urbanczyk",
    email: "murbanczyk@deloitte.com",
    room: "F",
  },
  {
    first: "Scott",
    last: "Silverstein",
    email: "scsilverstein@deloitte.com",
    room: "F",
  },
  { first: "Joseph", last: "Bakal", email: "jbakal@deloitte.com", room: "F" },
  { first: "John", last: "Daab", email: "jdaab@deloitte.com", room: "F" },
  {
    first: "Janice",
    last: "Keating",
    email: "jkeating@deloitte.com",
    room: "F",
  },
  {
    first: "Keyanna",
    last: "Conner",
    email: "kconner@deloitte.com",
    room: "F",
  },
  { first: "Kyle", last: "Cruley", email: "kcruley@deloitte.com", room: "F" },
  {
    first: "Kerri",
    last: "Maloney",
    email: "kemaloney@deloitte.com",
    room: "F",
  },
  { first: "Ken", last: "Wojdon", email: "kwojdon@deloitte.com", room: "F" },
  {
    first: "Lance",
    last: "Morimoto",
    email: "lmorimoto@deloitte.com",
    room: "F",
  },
  {
    first: "Matthew",
    last: "Gentile",
    email: "magentile@deloitte.com",
    room: "F",
  },
  { first: "Mike", last: "Connors", email: "mconnors@deloitte.com", room: "F" },
  { first: "Mohan", last: "Kumar", email: "mkumar@deloitte.com", room: "F" },
  { first: "Matt", last: "Widmer", email: "mwidmer@deloitte.com", room: "F" },
  {
    first: "William",
    last: "Gehrig",
    email: "wsgehrig@deloitte.com",
    room: "F",
  },
  { first: "Libby", last: "Bacon", email: "elbacon@deloitte.com", room: "F" },
  {
    first: "Christina",
    last: "Jackman",
    email: "cajackman@deloitte.com",
    room: "B",
  },
  {
    first: "Jason",
    last: "Manstof",
    email: "jmanstof@deloitte.com",
    room: "F",
  },
  { first: "Aldila", last: "Lobo", email: "alobo@deloitte.com", room: "F" },
  { first: "Beth", last: "Meagher", email: "bmeagher@deloitte.com", room: "F" },
  { first: "Julie", last: "Meehan", email: "jmeehan@deloitte.com", room: "F" },
  {
    first: "Lauren",
    last: "Powalisz",
    email: "lpowalisz@deloitte.com",
    room: "F",
  },
  { first: "Roger", last: "Hill", email: "roghill@deloitte.com", room: "F" },
  {
    first: "Gabrielle",
    last: "Housel",
    email: "ghousel@deloitte.com",
    room: "A",
  },
  { first: "Heidi", last: "Weis", email: "hweis@deloitte.com", room: "B" },
  { first: "Mark", last: "Szarka", email: "mszarka@deloitte.com", room: "C" },
  {
    first: "Lauren",
    last: "Rosinski",
    email: "larosinski@deloitte.com",
    room: "D",
  },
  {
    first: "Heather",
    last: "Pollard",
    email: "hpollard@deloitte.com",
    room: "E",
  },
  {
    first: "Stephanie",
    last: "Payne McMahon",
    email: "stepmcmahon@deloitte.com",
    room: "E",
  },
  { first: "Lori", last: "Lensing", email: "llensing@deloitte.com", room: "F" },
  { first: "Brian", last: "Breit", email: "bbreit@deloitte.com", room: "F" },
  {
    first: "Camille",
    last: "Daley",
    email: "camdaley@deloitte.com",
    room: "F",
  },
  { first: "Evan", last: "Rust", email: "evrust@deloitte.com", room: "F" },
  { first: "Karen", last: "Shea", email: "kashea@deloitte.com", room: "F" },
  {
    first: "Sarah",
    last: "Smith",
    email: "sarahsmith@deloitte.com",
    room: "F",
  },
  { first: "Steve", last: "Isert", email: "sisert@deloitte.com", room: "F" },
];

function OrbitalCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let raf,
      t = 0;
    const S = 400;
    canvas.width = S;
    canvas.height = S;
    const cx = S / 2,
      cy = S / 2;
    const orbits = [
      { a: 145, b: 75, rot: -0.52, tilt: 0.45 },
      { a: 145, b: 75, rot: 0.52, tilt: -0.45 },
      { a: 145, b: 75, rot: Math.PI / 2, tilt: 0.1 },
    ];
    function drawOrbit(o) {
      const cosT = Math.cos(o.tilt);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(o.rot);
      ctx.scale(1, cosT);
      for (let w = 22; w >= 2; w -= 4) {
        ctx.beginPath();
        ctx.ellipse(0, 0, o.a, o.b, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0,200,60,${(0.025 * (22 - w)) / 5})`;
        ctx.lineWidth = w;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.ellipse(0, 0, o.a, o.b, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(30,255,80,0.82)";
      ctx.lineWidth = 2.2;
      ctx.shadowColor = "#00ff55";
      ctx.shadowBlur = 10;
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, 0, o.a, o.b, 0, Math.PI * 0.55, Math.PI * 1.45);
      ctx.strokeStyle = "rgba(100,255,180,0.95)";
      ctx.lineWidth = 3;
      ctx.shadowColor = "#80ffcc";
      ctx.shadowBlur = 18;
      ctx.stroke();
      ctx.restore();
    }
    function drawDot(o, t, phase) {
      const angle = t * 0.018 + phase;
      const cosT = Math.cos(o.tilt);
      const cosR = Math.cos(o.rot),
        sinR = Math.sin(o.rot);
      const x0 = o.a * Math.cos(angle);
      const y0 = o.b * cosT * Math.sin(angle);
      const x = cx + x0 * cosR - y0 * sinR;
      const y = cy + x0 * sinR + y0 * cosR;
      const g = ctx.createRadialGradient(x, y, 0, x, y, 10);
      g.addColorStop(0, "rgba(200,255,200,0.9)");
      g.addColorStop(1, "rgba(0,255,80,0)");
      ctx.beginPath();
      ctx.arc(x, y, 10, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = "#efffef";
      ctx.shadowColor = "#afffcf";
      ctx.shadowBlur = 8;
      ctx.fill();
    }
    function draw() {
      ctx.clearRect(0, 0, S, S);
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 120);
      g.addColorStop(0, "rgba(0,180,60,0.18)");
      g.addColorStop(0.5, "rgba(0,100,30,0.07)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, S, S);
      orbits.forEach((o) => drawOrbit(o));
      orbits.forEach((o, i) => drawDot(o, t, i * 2.09));
      t++;
      raf = requestAnimationFrame(draw);
    }
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <canvas
      ref={canvasRef}
      style={{ width: 220, height: 220, display: "block" }}
    />
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [searched, setSearched] = useState(false);

  function search() {
    if (!query.trim()) return;
    setSearched(true);
    const q = query.trim().toLowerCase();
    const match = ATTENDEES.find((p) => p.email.toLowerCase() === q);
    setResult(match || null);
  }

  function handleKey(e) {
    if (e.key === "Enter") search();
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#000",
        color: "#cfffcf",
        fontFamily: "sans-serif",
        padding: "2rem 1rem",
      }}
    >
      <div style={{ maxWidth: 480, margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginBottom: 36,
          }}
        >
          <OrbitalCanvas />
          <h2
            style={{
              fontSize: 22,
              fontWeight: 500,
              margin: "12px 0 4px",
              color: "#7fff7f",
              letterSpacing: "0.04em",
            }}
          >
            Breakout room lookup
          </h2>
          <p
            style={{
              fontSize: 13,
              color: "#3a7a3a",
              margin: 0,
              textAlign: "center",
            }}
          >
            Enter your Deloitte email to find your assigned room
          </p>
        </div>

        <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
          <input
            type="email"
            placeholder="e.g. jsmith@deloitte.com"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSearched(false);
              setResult(null);
            }}
            onKeyDown={handleKey}
            autoFocus
            style={{
              flex: 1,
              fontSize: 15,
              background: "#0a1a0a",
              border: "1px solid #1a4a1a",
              borderRadius: 8,
              color: "#afffaf",
              padding: "10px 14px",
              outline: "none",
            }}
          />
          <button
            onClick={search}
            style={{
              padding: "0 20px",
              fontSize: 15,
              background: "transparent",
              border: "1px solid #2a7a2a",
              borderRadius: 8,
              color: "#7fff7f",
              cursor: "pointer",
            }}
          >
            Search
          </button>
        </div>

        {searched && !result && (
          <div
            style={{
              background: "#050f05",
              border: "1px solid #1a3a1a",
              borderRadius: 12,
              padding: "1.25rem",
              color: "#3a7a3a",
              fontSize: 14,
              textAlign: "center",
            }}
          >
            No match found. Double-check your email address.
          </div>
        )}

        {result && (
          <div
            style={{
              background: "#050f05",
              border: "1px solid #1a4a1a",
              borderRadius: 12,
              padding: "1.25rem 1.5rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              boxShadow: "0 0 24px rgba(0,255,80,0.08)",
            }}
          >
            <div>
              <p
                style={{
                  margin: "0 0 4px",
                  fontWeight: 500,
                  fontSize: 17,
                  color: "#afffaf",
                }}
              >
                {result.first} {result.last}
              </p>
              <p style={{ margin: 0, fontSize: 13, color: "#3a7a3a" }}>
                {result.email}
              </p>
            </div>
            <div
              style={{
                background: "#071507",
                border: "1px solid #2a7a2a",
                borderRadius: 10,
                padding: "12px 28px",
                textAlign: "center",
                flexShrink: 0,
                boxShadow: "0 0 16px rgba(0,255,80,0.12)",
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontSize: 10,
                  color: "#3a7a3a",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                Breakout Room
              </p>
              <p
                style={{
                  margin: 0,
                  fontSize: 42,
                  fontWeight: 500,
                  color: "#7fff7f",
                  lineHeight: 1.1,
                }}
              >
                {result.room}
              </p>
            </div>
          </div>
        )}

        {!searched && (
          <p
            style={{
              fontSize: 12,
              color: "#1a4a1a",
              textAlign: "center",
              marginTop: 8,
            }}
          >
            {ATTENDEES.length} attendees loaded
          </p>
        )}
      </div>
    </div>
  );
}
