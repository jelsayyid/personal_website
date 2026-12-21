import Image from "next/image";
import Link from "next/link";
import { WRITING } from "./content";

function SectionTitle({children}:{children:React.ReactNode}){
  return <h2 className="sectionTitle">{children}</h2>;
}
function Press({items}:{items:typeof WRITING}){
  return items.map(item=><a key={item.href} className="press" href={item.href}><span>{item.title}</span><small>{item.meta.startsWith("By")?"Reporting by Joseph Elsayyid":"Featured in Yale Daily News"}</small></a>);
}
export default function Home(){
  return <>
    <div className="wrap hero">
      <div>

        <h1>Hey, I’m Joseph!</h1>
        <p className="lead">I’m an engineer interested in how machines make sense of the physical world.</p>
        <p>These days, I’m a founding engineer at Dexterous Labs, where we’re working on giving robots a sense of touch.</p>
        <p>I studied electrical engineering and computer science at Yale, and I’ve stuck around for another year to pursue a master’s in Technology Management at the Yale School of Management.</p>
        <p>I hold advanced certificates in Mandarin Chinese, Arabic, and Spanish and speak conversational French.</p>
        <p>I’m glad you’re here. Below are a few things I’ve been working on.</p>
      </div>
      <Image src="/joseph-elsayyid-hero.png" alt="Joseph Elsayyid standing beside stone columns at Yale." width={1421} height={947} preload />
    </div>
    <section className="wrap section" id="engineering">
      <span id="work" /><SectionTitle>Engineering work</SectionTitle>
      <article className="feature">
        <Link className="featureImage" href="/projects/radar-navigation" aria-label="Open Radar-Guided Navigation"><Image src="/radar.webp" width={1600} height={1438} alt="A red radar board and a green capture board mounted on the TurtleBot3." /></Link>
        <div>
        <h3>Radar-Guided Navigation</h3>
        <p>At Yale, we built a mobile robot that uses a single 77 GHz radar to perceive obstacles. A neural network running onboard estimates depth, and the robot uses those estimates to navigate and map indoor spaces.</p>
        <p>We tested obstacle avoidance on the robot and evaluated our mapping algorithms on 1,341 scans from two indoor routes.</p>
        <Link className="textlink" href="/projects/radar-navigation">Watch the demo and explore the results</Link></div>
      </article>
      <article className="split" id="dexterous">
        <div><h3>Dexterous Labs</h3></div>
        <figure>
          <Image src="/dexterous-labs.webp" width={420} height={420} alt="Close-up of the circular metal mounting plate on a Dexterous Labs sensor." />
          <figcaption>Photo via Yale Ventures</figcaption>
        </figure>
        <div>
        <p>In 2026, I launched Dexterous Labs with a Yale robotics professor and a mechanical engineering student. We’re developing commercial sensors that could let a robot adjust its grip as an object shifts, slips or meets resistance.</p>
        <p>A robot can recognize a strawberry without knowing how firmly to hold it. I believe the next generation of robots will need a sense of touch as fundamental to their intelligence as vision is today.</p></div>
      </article>
      <Link href="/projects/ai-hardware" className="indexRow"><h3>AI hardware</h3><p>Benchmarking a 28 nm accelerator in Hong Kong and testing transformer models on Raspberry Pi and FPGA hardware at Yale.</p></Link>
      <Link href="/projects/edgepulse" className="indexRow"><h3>EdgePulse</h3><p>Recording pulse and motion together to investigate what happens to an optical signal when a wrist moves.</p></Link>
      <details><summary>More engineering projects</summary>
        <div className="extra"><div><h4>Kuan Lab at Yale School of Medicine</h4><p>I built Python tools for large 3D electron microscopy datasets. I used chunked HDF5 and Zarr storage to work with the data in sections, then built graphs of tissue fragments so researchers could distinguish accepted, rejected and uncertain connections.</p><a className="textlink" href="https://github.com/jelsayyid/postseg-connectomics">View code</a></div>
        <div><h4>Automated composting with IEEE Yale</h4><p>I built a controller for a composting prototype designed with Yale’s 14 dining halls in mind. It used temperature, humidity and carbon dioxide measurements to control actuators and monitor the effect of each adjustment.</p></div></div>
      </details>
    </section>
    <section className="wrap section" id="rewind">
      <SectionTitle>Rewind</SectionTitle>
      <div className="split"><div><h3>A language tutor that learns from your conversations.</h3></div>
      <div><p>When I can’t find a word in Mandarin, I usually find a way around it. The conversation moves on. By the time I sit down to study, I’ve forgotten which word I needed.</p>
      <p>I’m building Rewind so I can press a button in my pocket and keep talking. Later, I want to hear the exact moment I hesitated and practice a better way to say what I meant.</p>
      <p>The prototype pairs a battery-powered ESP32-S3 recorder with software that processes speech locally. Over weeks of conversations, I want Rewind to notice the words and grammar I keep reaching for. The more I use the language outside the classroom, the better my tutor should know what to teach me.</p>
      <p>Rewind was selected for the Tsai CITY Launch Pad Fall 2026 cohort.</p></div></div>
    </section>
    <div className="tint"><section className="wrap section" id="leadership">
      <SectionTitle>Leadership &amp; teaching</SectionTitle>
      <article className="split"><div><h3>Yale College Council Technology Division</h3></div>
      <div><p>I founded YCC Tech and led an 11-person team to fund and build technology for more than 7,000 Yale undergraduates. I served as an elected YCC senator and chaired the division from 2025 to 2026. The Yale College Council has allocated $15,000 to YCC Tech to date.</p>
      <p>Through Dreamboard, we funded independent hardware projects and coached students building systems that could sense conditions on campus. Teams used Raspberry Pi computers to track room occupancy and built monitors to measure air quality.</p>
      <p>I launched the Bounty Board so students building campus apps could share infrastructure. We commissioned a starter kit for Yale’s Central Authentication Service and APIs for rooms, dining, events and campus maps. I set standards for each project, including written specifications, acceptance tests, public code and a working demo.</p>
      <p>We also partnered with Anthropic on a hands-on AI workshop, hosted alumni in technology and launched a $1,000 Innovation Prize pool.</p>
      <a href="https://ycctech.org" className="textlink">Visit YCC Tech</a></div></article>
      <article className="teaching"><div className="photos">
        <figure><Image src="/cubesat.webp" alt="A student-built circuit inside an open CubeSat-style housing with a Yale panel." width={1200} height={1600}/><figcaption>A team’s prototype on the workbench.</figcaption></figure>
        <figure><Image src="/presentation.webp" alt="A projected slide showing a second team’s sensor prototype and its recommendations for study locations." width={1200} height={1600}/><figcaption>Another team presents its design.</figcaption></figure>
      </div><div><h3>Yale Young Global Scholars</h3>
      <p>My students built and demonstrated 15 CubeSat-style environmental sensing prototypes in a course I designed and led at Yale Young Global Scholars. The summer 2026 program brought together students from 159 countries.</p>
      <p>I built working demonstrations for the classroom and coached teams as they defined their missions, chose sensors, assembled circuits and tested their embedded software. One prototype used UV light, noise and temperature readings to recommend study locations.</p>
      <p>I also taught three original seminars on embedded computing, health data, cybersecurity and semiconductor supply chains.</p></div></article>
      <article className="split">
        <h3>Yale College Student Advisory Committee</h3>
        <div>
          <p>In the 2025-2026 academic year, I was one of five students selected to advise the dean on undergraduate science and quantitative reasoning education, including how Yale College allocates resources across these fields.</p>
          <a href="https://science.yalecollege.yale.edu/academics-and-tutoring/student-advisory-committee" className="textlink">View the committee at Yale</a>
        </div>
      </article>
      <article className="split"><div><h3>Yale School of Management</h3></div><p>In fall 2026, I served as a teaching assistant for Financial Computing, Health Care Strategy and Macroeconomic Implications of Globalization.</p></article>
    </section></div>
    <section className="wrap section" id="about">
      <SectionTitle>About me</SectionTitle>
      <div className="split" id="global">
        <h3>Languages &amp; places</h3>
        <div>
          <p>I speak Mandarin Chinese and Arabic at ACTFL Advanced levels, professional-level Spanish, and conversational French.</p>
          <p>Before Yale, I took part in three U.S. State Department exchange programs. Years later, while working in computing labs in Belgium and Hong Kong, I became especially interested in how export controls and dependence on foreign chip suppliers shape what engineers can build.</p>
        </div>
      </div>
      <div className="exchanges">
        <article>
          <h3>Argentina &amp; Chile</h3>
          <p>I was one of 48 students selected nationally for the U.S. State Department’s Youth Ambassadors program for Argentina and Chile. I later returned as an alumni ambassador and was one of 75 alumni selected to present our work at the State Department’s Youth Ambassadors Summit in Washington, D.C.</p>
        </article>
        <article>
          <h3>Germany</h3>
          <p>Through the Congress-Bundestag Youth Exchange (CBYX), I studied German and explored European technology policy and diplomacy. I later served on the U.S. Consulate Hamburg Youth Council, advising the U.S. consul general.</p>
        </article>
        <article>
          <h3>Taiwan</h3>
          <p>I was one of 13 U.S. scholars selected for a year of funded Mandarin study in Taiwan through the State Department’s NSLI-Y program. At Wenzao Ursuline University of Languages, I conducted research in Mandarin on how young people in Taiwan describe their cultural and political identity.</p>
        </article>
      </div>
      <div className="split">
        <h3>Jordan &amp; regional policy</h3>
        <div>
          <p>In summer 2023, I joined FutureTEC in Amman as a cyber defense intern. I worked with an Arabic-speaking team that investigated alerts by comparing network and application logs and recommended responses to incidents affecting clients across the Middle East.</p>
          <p>I was also a Peace &amp; Dialogue Leadership Initiative (PDLI) fellow with Yale and West Point. Our group of about 30 fellows studied U.S. policy in the Middle East, regional security and peacebuilding in 2024 and 2025.</p>
        </div>
      </div>
      <div className="split"><h3>Education &amp; honors</h3><div><h4>Yale School of Management</h4><p>Master of Management Studies in Technology Management, expected May 2027</p><h4>Yale University</h4><p>B.S. in Electrical Engineering and Computer Science, May 2026</p>
      <p>Yale STARS Science Fellowship, Alan S. Tetelman 1958 Fellowship, U.S. Congressional Commendation and ISA Award for Advanced Arabic Study.</p></div></div>
    </section>
    <section className="wrap section" id="writing"><SectionTitle>Writing &amp; coverage</SectionTitle>
      <Press items={[WRITING[1], WRITING[0], ...WRITING.slice(2, 4)]}/>
      <details><summary>More coverage</summary><Press items={WRITING.slice(4)}/></details>
    </section>
  </>;
}
