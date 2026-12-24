import Image from "next/image";
import styles from "./ContactInquirySection.module.css";
import Container from "@/components/layout/Container";
import ContactForm from "./ContactForm";

export default function ContactInquirySection() {
    return (
        <Container>
            <div className={styles.grid}>
                <div className={styles.left}>
                    <ContactForm />
                </div>

                <div className={styles.right}>
                    <Image
                        src="/contact/inquiry.jpg"
                        alt="이원테크 제조 협업 상담"
                        width={1280}
                        height={1920}
                        sizes="(max-width: 900px) 0px, 50vw"
                        className={styles.rightImg}
                    />
                </div>
            </div>
        </Container>
    );
}