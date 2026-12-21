import Script from "next/script";
import Image from "next/image";

export function LandingAbout() {
  return (
    <section id="about" className="about">
      <div className="wrap">
        <div>
          <h2>About the branch</h2>
          <p>
            At the IEEE Student Branch of Uva Wellassa University, students
            learn beyond the classroom, lead their own projects and connect with
            engineers around the world.
          </p>
        </div>
        <div className="lab" data-moment="picture-develops">
          <Image
            src="/photos/robotics-arm.jpg"
            alt="Robotic arms on an automation lab bench"
            width={1800}
            height={1198}
            sizes="(max-width:760px) 110vw, 64vw"
          />
        </div>
      </div>
      <Script type="module" src="/assets/moments/moments.js" />
    </section>
  );
}
