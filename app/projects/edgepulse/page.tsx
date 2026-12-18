import { Intro, NextProject, meta } from "../shared";
export const metadata = meta("edgepulse","EdgePulse","An embedded testbed for comparing optical pulse signals with wrist motion using an Arduino, an inertial sensor and Python.","/joseph-elsayyid-hero.png");
export default function EdgePulse(){
 return <article className="wrap project">
  <Intro title="EdgePulse">I built a wearable sensing testbed to study how wrist motion affects the optical signal used to estimate a pulse.</Intro>
  <section className="split flow"><h2>Recording movement alongside pulse</h2>
    <div><p>I paired a MAX30102 optical sensor with the accelerometer and gyroscope on an Arduino Nano 33 BLE Sense. The optical sensor measures reflected red and infrared light. The inertial sensor records acceleration and rotation along three axes each.</p>
    <p>I wrote firmware to timestamp motion readings at roughly 50 samples per second and stream them over USB. My Python tools saved the readings as CSV files so I could plot the signals and label periods of movement.</p></div>
  </section>
  <section className="split"><h2>Two sensors, two sampling rates</h2>
    <div><p>The sensors sample at different rates. My combined logger paired each optical sample with the most recent motion reading. That means two successive rows can contain different optical measurements but the same motion values.</p>
    <p>That distinction matters when reading a plot. A flat stretch in the motion trace can mean the logger reused a reading while it waited for the next sample.</p>
    <a className="textlink" href="https://github.com/jelsayyid/edgepulse">Explore the firmware and analysis tools</a></div>
  </section>
  <NextProject slug="radar-navigation" title="Radar-Guided Navigation"/>
 </article>;
}
