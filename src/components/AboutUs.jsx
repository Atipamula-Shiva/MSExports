// import React from "react";
// import { CheckCircle } from "lucide-react";

// const colors = {
//   primary: "#1a365d",
//   accent: "#3182ce",
//   text: "#2d3748",
//   textLight: "#718096",
//   light: "#f7fafc",
//   shadow: "0 10px 25px rgba(0,0,0,0.08)",
//   radius: "14px",
// };

// const AboutUs = ({ id }) => {
//   return (
//     <section
//       id={id}
//       style={{
//         padding: "5rem 0",
//         background:
//           "linear-gradient(180deg, #f7fafc 0%, #ffffff 100%)",
//       }}
//     >
//       <div
//         style={{
//           maxWidth: "1200px",
//           margin: "0 auto",
//           padding: "0 20px",
//           display: "flex",
//           flexDirection: "column",
//           gap: "5rem",
//         }}
//       >
//         {/* ABOUT US TITLE */}
//         <div style={{ textAlign: "center" }}>
//           <span
//             style={{
//               backgroundColor: "#e6f0fb",
//               color: colors.accent,
//               padding: "0.4rem 1rem",
//               borderRadius: "999px",
//               fontSize: "0.9rem",
//               fontWeight: "600",
//             }}
//           >
//             Who We Are
//           </span>

//           <h1
//             style={{
//               fontSize: "3rem",
//               color: colors.primary,
//               marginTop: "1rem",
//               fontWeight: "700",
//             }}
//           >
//             About Us
//           </h1>
//         </div>

//         {/* OUR JOURNEY */}
//         <div
//           style={{
//             display: "grid",
//             gridTemplateColumns: "1fr 1fr",
//             gap: "4rem",
//             alignItems: "center",
//             backgroundColor: "#ffffff",
//             padding: "3rem",
//             borderRadius: colors.radius,
//             boxShadow: colors.shadow,
//           }}
//         >
//           <div>
//             <h2
//               style={{
//                 fontSize: "2.2rem",
//                 color: colors.primary,
//                 marginBottom: "1rem",
//               }}
//             >
//               Our Journey
//             </h2>

//             <p style={{ color: colors.textLight, marginBottom: "1rem" }}>
//               Welcome to <strong>MS Exports</strong>, your trusted partner in
//               premium agro and jaggery exports from India. Founded by two
//               committed entrepreneurs, <strong>Mohanthy and Shiva</strong>.
//             </p>

//             <p style={{ color: colors.textLight }}>
//               Our journey began with a simple vision — to deliver excellence,
//               build long-term relationships, and bring authentic Indian
//               agricultural products to the world.
//             </p>
//           </div>

//           <img
//             src="/images/journey.jpg"
//             alt="Our Journey"
//             style={{
//               width: "100%",
//               borderRadius: colors.radius,
//               boxShadow: colors.shadow,
//             }}
//           />
//         </div>

//         {/* WHAT DRIVES US */}
//         <div
//           style={{
//             display: "grid",
//             gridTemplateColumns: "1fr 1fr",
//             gap: "4rem",
//             alignItems: "center",
//             background:
//               "linear-gradient(135deg, #f0f7ff 0%, #ffffff 100%)",
//             padding: "3rem",
//             borderRadius: colors.radius,
//             boxShadow: colors.shadow,
//           }}
//         >
//           <img
//             src="/images/what-drives-us.jpg"
//             alt="What Drives Us"
//             style={{
//               width: "100%",
//               borderRadius: colors.radius,
//               boxShadow: colors.shadow,
//             }}
//           />

//           <div>
//             <h2
//               style={{
//                 fontSize: "2.2rem",
//                 color: colors.primary,
//                 marginBottom: "1rem",
//               }}
//             >
//               What Drives Us
//             </h2>

//             <p
//               style={{
//                 color: colors.textLight,
//                 marginBottom: "1.5rem",
//               }}
//             >
//               A simple but powerful belief — quality builds trust, and trust
//               builds long-term partnerships.
//             </p>

//             <ul style={{ listStyle: "none", padding: 0 }}>
//               {[
//                 "Strict quality control",
//                 "Transparent sourcing",
//                 "Sustainable farmer partnerships",
//               ].map((item, index) => (
//                 <li
//                   key={index}
//                   style={{
//                     display: "flex",
//                     alignItems: "center",
//                     gap: "0.75rem",
//                     marginBottom: "0.75rem",
//                     color: colors.text,
//                     fontWeight: "500",
//                   }}
//                 >
//                   <CheckCircle size={20} color={colors.accent} />
//                   {item}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>

//         {/* WHAT WE STAND FOR */}
//         <div
//           style={{
//             backgroundColor: colors.light,
//             padding: "4rem 3rem",
//             borderRadius: colors.radius,
//           }}
//         >
//           <h2
//             style={{
//               fontSize: "2.2rem",
//               color: colors.primary,
//               textAlign: "center",
//               marginBottom: "3rem",
//             }}
//           >
//             What We Stand For
//           </h2>

//           <div
//             style={{
//               display: "grid",
//               gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
//               gap: "2rem",
//             }}
//           >
//             {[
//               "Uncompromising Quality",
//               "Reliable Service",
//               "Global Export Reach",
//               "Fair Trade Practices",
//             ].map((item, index) => (
//               <div
//                 key={index}
//                 style={{
//                   backgroundColor: "#ffffff",
//                   padding: "2rem",
//                   borderRadius: colors.radius,
//                   boxShadow: colors.shadow,
//                   textAlign: "center",
//                 }}
//               >
//                 <CheckCircle
//                   size={28}
//                   color={colors.accent}
//                   style={{ marginBottom: "0.75rem" }}
//                 />
//                 <p
//                   style={{
//                     fontWeight: "600",
//                     color: colors.text,
//                   }}
//                 >
//                   {item}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutUs;


import React from "react";
import {
  Target,
  Award,
  Zap,
  Heart,
  Shield,
  TrendingUp,
} from "lucide-react";

const AboutUs = ({ id }) => {
  const styles = {
    section: {
      padding: "6rem 0",
      background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
    },
    container: {
      maxWidth: "1280px",
      margin: "0 auto",
      padding: "0 1.5rem",
    },
    header: {
      textAlign: "center",
      marginBottom: "5rem",
    },
    title: {
      fontSize: "clamp(2.5rem, 4vw, 3.5rem)",
      fontWeight: "800",
      background: "linear-gradient(135deg, #1a365d 0%, #3182ce 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      marginBottom: "1.5rem",
    },
    titleUnderline: {
      width: "80px",
      height: "4px",
      background: "linear-gradient(90deg, #3182ce, #63b3ed)",
      margin: "1rem auto",
      borderRadius: "2px",
    },
    contentGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "5rem",
      alignItems: "center",
      marginBottom: "5rem",
    },
    sectionTitle: {
      fontSize: "2.3rem",
      fontWeight: "700",
      color: "#1a365d",
      marginBottom: "1.5rem",
      display: "flex",
      alignItems: "center",
      gap: "1rem",
    },
    sectionText: {
      color: "#4a5568",
      lineHeight: 1.8,
      marginBottom: "1.5rem",
      fontSize: "1.1rem",
    },
    highlight: {
      color: "#3182ce",
      fontWeight: "600",
    },
    featureList: {
      listStyle: "none",
      padding: 0,
      marginTop: "2rem",
    },
    featureItem: {
      display: "flex",
      alignItems: "center",
      gap: "1rem",
      marginBottom: "1rem",
      padding: "1rem",
      background: "white",
      borderRadius: "12px",
      boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
    },
    featureIcon: {
      color: "#3182ce",
    },
    featureText: {
      color: "#2d3748",
      fontSize: "1rem",
    },
    imageWrapper: {
      borderRadius: "20px",
      overflow: "hidden",
      boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
    },
    image: {
      width: "100%",
      display: "block",
    },
  };

  const standForPoints = [
    "Uncompromising Quality: Every batch undergoes rigorous checks to ensure purity and freshness.",
    "Reliable Service: On-time delivery and responsive customer support for every order.",
    "Global Reach: Exporting to international markets with seamless logistics handling.",
    "Farmer Partnerships: Supporting sustainable cultivation and fair trade practices.",
  ];

  return (
    <section id={id} style={styles.section}>
      <div style={styles.container}>
        {/* HEADER */}
        <div style={styles.header}>
          <h1 style={styles.title}>About Us</h1>
          <div style={styles.titleUnderline} />
        </div>

        {/* OUR JOURNEY */}
        <div style={styles.contentGrid}>
          <div>
            <h2 style={styles.sectionTitle}>
              <Target size={28} /> Our Journey
            </h2>
            <p style={styles.sectionText}>
              Welcome to MS Exports, your trusted partner in premium agro and
              jaggery exports from India. Founded by two committed entrepreneurs,
              <span style={styles.highlight}> Mohanthy and Shiva</span>, we focus
              on delivering authentic Indian agricultural products globally.
            </p>
            <p style={styles.sectionText}>
              Our journey began with a simple vision — to deliver excellence,
              build long-term relationships, and grow through integrity and
              trust.
            </p>
          </div>

          <div style={styles.imageWrapper}>
            <img
              src="https://drlawassociates.in/wp-content/uploads/2022/07/shipping-1.jpeg"
              alt="Our Journey"
              style={styles.image}
            />
          </div>
        </div>

        {/* WHAT DRIVES US */}
        <div style={styles.contentGrid}>
          <div style={styles.imageWrapper}>
            <img
              src="https://c.ndtvimg.com/2025-12/ishabjpo_health-benefits-of-jaggery-for-winter_625x300_18_December_25.jpg"
              alt="What Drives Us"
              style={styles.image}
            />
          </div>

          <div>
            <h2 style={styles.sectionTitle}>
              <Award size={28} /> What Drives Us
            </h2>
            <p style={styles.sectionText}>
              A powerful belief guides us — quality builds trust, and trust
              builds long-term partnerships.
            </p>

            <ul style={styles.featureList}>
              {standForPoints.map((item, index) => {
                const [title, description] = item.split(":");

                return (
                  <li key={index} style={styles.featureItem}>
                    <Award size={24} style={styles.featureIcon} />
                    <span style={styles.featureText}>
                      <span style={{ fontWeight: "600", color: "#1a365d" }}>
                        {title}:
                      </span>
                      <span> {description}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
