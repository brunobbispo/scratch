import AboutSection from '../AboutSection'
import profileImage from "@assets/generated_images/Professional_creative_portrait_photo_9ffba222.png";

export default function AboutSectionExample() {
  return (
    <AboutSection
      profileImage={profileImage}
      name="Jordan Rivers"
      title="Creative Designer & Visual Artist"
      bio="I'm a multidisciplinary creative with over 8 years of experience bringing bold ideas to life. My work bridges the gap between strategic thinking and beautiful execution, helping brands tell their stories through compelling visuals.

When I'm not designing, you'll find me exploring new cities with my camera or experimenting with new creative techniques."
    />
  );
}
