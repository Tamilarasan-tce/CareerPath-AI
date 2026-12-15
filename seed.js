require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Question = require('../models/Question');
const Career = require('../models/Career');

const careers = [
  ['Software Developer','Build reliable applications and software systems.',[['Programming Fundamentals',70],['Java',55],['Data Structures',65]],['Programming Basics','Object-Oriented Programming'],['Task Tracker','REST API Service'],['System Design']],
  ['Data Analyst','Turn data into actionable business insights.',[['Database Management',65],['Analytical Thinking',70],['Numerical Ability',65]],['Data Analysis with Python','SQL Fundamentals'],['Sales Dashboard','Data Cleaning Project'],['Machine Learning Basics']],
  ['AI/ML Engineer','Build intelligent systems using machine learning.',[['Python',75],['Data Structures',70],['Analytical Thinking',75]],['Machine Learning','Deep Learning'],['Image Classifier','Prediction Model'],['MLOps']],
  ['Cybersecurity Analyst','Protect systems, networks, and data.',[['Problem-solving',70],['Critical Thinking',65],['Networking',65]],['Cybersecurity Fundamentals','Ethical Hacking'],['Security Audit','Password Strength Tool'],['Cloud Security']],
  ['UI/UX Designer','Design accessible and engaging digital experiences.',[['Creativity',70],['Communication',65],['Critical Thinking',60]],['UX Research','UI Design'],['Mobile App Redesign','Design System'],['Design Leadership']],
  ['Cloud Engineer','Deploy and operate scalable cloud infrastructure.',[['Database Management',60],['Problem-solving',65],['Web Development',55]],['Cloud Computing','Docker and Kubernetes'],['Cloud Deployment','Monitoring Dashboard'],['Platform Engineering']],
  ['Full Stack Developer','Create complete web applications end to end.',[['JavaScript',75],['Web Development',75],['Database Management',65]],['The Complete Web Developer','Full-Stack Web Development'],['Portfolio Website','Task Manager','Full-Stack Store'],['Microservices']],
  ['Business Analyst','Bridge business needs and technical solutions.',[['Communication',75],['Analytical Thinking',70],['Critical Thinking',65]],['Business Analysis','Data Visualization'],['Process Model','Requirements Dashboard'],['Product Strategy']],
  ['Product Manager','Plan and deliver products customers value.',[['Leadership',70],['Communication',75],['Critical Thinking',70]],['Product Management','User Research'],['Product Roadmap','Feature Experiment'],['AI Product Strategy']],
  ['DevOps Engineer','Automate software delivery and operations.',[['Web Development',55],['Problem-solving',70],['Database Management',60]],['Linux','CI/CD and DevOps'],['Deployment Pipeline','Infrastructure Monitoring'],['GitOps']]
];

const questions = [
 ['Technical Skills','What keyword declares a JavaScript variable that can be reassigned?',['var','const','static','final'],'var','Easy','let and var create mutable variables; var is older JavaScript syntax.'],
 ['Technical Skills','Which data structure follows FIFO order?',['Stack','Queue','Tree','Graph'],'Queue','Easy','A queue processes items in first-in, first-out order.'],
 ['Technical Skills','What does SQL primarily manage?',['Databases','Images','Network cables','Operating systems'],'Databases','Easy','SQL is used to query and manage relational databases.'],
 ['Technical Skills','In Java, what is inheritance used for?',['Reusing parent class behavior','Deleting objects','Creating CSS','Encrypting networks'],'Reusing parent class behavior','Medium','Inheritance allows a class to reuse and specialize another class.'],
 ['Technical Skills','Which HTTP method is commonly used to create a resource?',['GET','POST','HEAD','OPTIONS'],'POST','Easy','POST commonly creates a new resource.'],
 ['Technical Skills','What is the time complexity of binary search on a sorted array?',['O(n)','O(log n)','O(n squared)','O(1)'],'O(log n)','Medium','Binary search halves the remaining search range each step.'],
 ['Technical Skills','Which technology is used to style web pages?',['CSS','MongoDB','Python','TCP'],'CSS','Easy','CSS controls presentation and layout.'],
 ['Soft Skills','Which approach is best for resolving a disagreement in a team?',['Ignore it','Discuss facts and listen','Blame a person','Cancel the project'],'Discuss facts and listen','Easy','Constructive disagreement uses open, fact-based discussion.'],
 ['Soft Skills','What demonstrates effective leadership?',['Always giving orders','Guiding and empowering others','Avoiding decisions','Working alone'],'Guiding and empowering others','Medium','Effective leaders support decisions and people.'],
 ['Soft Skills','What is the best first step for prioritizing work?',['Start with the quickest task','Identify impact and deadlines','Do work in arrival order','Avoid planning'],'Identify impact and deadlines','Easy','Priorities should account for urgency and impact.'],
 ['Soft Skills','Which behavior shows adaptability?',['Refusing new tools','Adjusting plans with new information','Repeating failed methods','Avoiding feedback'],'Adjusting plans with new information','Medium','Adaptable people revise plans as conditions change.'],
 ['Soft Skills','A teammate is confused. The best response is:',['Mock the teammate','Clarify expectations patiently','Assign more work','Leave them alone'],'Clarify expectations patiently','Easy','Clear, respectful communication helps collaboration.'],
 ['Soft Skills','Which practice supports creative problem solving?',['Reject unfamiliar ideas','Explore multiple alternatives','Use only past solutions','Stop after the first idea'],'Explore multiple alternatives','Medium','Diverse ideas expand the solution space.'],
 ['Soft Skills','Critical thinking primarily involves:',['Accepting claims','Evaluating evidence and assumptions','Working faster','Avoiding questions'],'Evaluating evidence and assumptions','Medium','Critical thinking evaluates reasoning and evidence.'],
 ['Aptitude','What comes next: 2, 4, 8, 16, ?',['20','24','32','34'],'32','Easy','Each number doubles.'],
 ['Aptitude','If 3 shirts cost $45, one shirt costs:',['$15','$12','$20','$18'],'$15','Easy','Divide 45 by 3.'],
 ['Aptitude','Which number does not belong: 3, 9, 27, 81, 100?',['27','81','100','9'],'100','Medium','The others are powers of 3.'],
 ['Aptitude','A train travels 120 km in 2 hours. Its average speed is:',['60 km/h','120 km/h','30 km/h','240 km/h'],'60 km/h','Easy','Divide distance by time.'],
 ['Aptitude','Which word is closest in meaning to “concise”?',['Brief','Confusing','Lengthy','Uncertain'],'Brief','Easy','Concise means expressing much in few words.'],
 ['Aptitude','If all A are B and all B are C, then:',['All C are A','All A are C','No A are C','All B are A'],'All A are C','Medium','A membership is transitive through B to C.'],
 ['Aptitude','What is 15% of 200?',['15','30','45','20'],'30','Easy','0.15 multiplied by 200 equals 30.']
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  await User.deleteMany({});
  await Question.deleteMany({});
  await Career.deleteMany({});
  const password = await bcrypt.hash('Admin@123', 12);
  await User.create({ name: 'CareerPath Admin', email: 'admin@careerpath.ai', password, education: 'Postgraduate', fieldOfStudy: 'Computer Science', role: 'admin' });
  await Question.insertMany(questions.map(q => ({ category:q[0], question:q[1], options:q[2], correctAnswer:q[3], difficulty:q[4], explanation:q[5] })));
  await Career.insertMany(careers.map(c => ({ title:c[0], description:c[1], requiredSkills:c[2].map(s=>({skill:s[0],level:s[1]})), recommendedCourses:c[3], projects:c[4], futureLearning:c[5] })));
  console.log('Seeded admin, careers, and questions');
  await mongoose.disconnect();
}
seed().catch(err => { console.error(err); process.exit(1); });
