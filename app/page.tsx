import styles from "@/components/home/home.module.css";
import HomeHero from "@/components/home/HomeHero";
import HomeAbout from "@/components/home/HomeAbout";
import HomeScope from "@/components/home/HomeScope";
import HomeProducts from "@/components/home/HomeProducts";
import HomeDevelopment from "@/components/home/HomeDevelopment";
import { HomeCerts, HomeContact } from "@/components/home/HomeCertsContact";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
    return (
        <main className={styles.page}>
            <HomeHero />
            <HomeAbout />
            <HomeScope />
            <HomeProducts />
            <HomeDevelopment />
            <HomeCerts />
            <HomeContact />
            <Footer />
        </main>
    );
}
