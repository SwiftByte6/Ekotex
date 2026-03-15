import SolutionLandingPage from '@/components/SolutionLandingPage';

export const metadata = {
    title: 'Hard Water Solution for Housing Societies in Mumbai | Ekotex India',
    description: 'Expert hard water solution for housing societies in Mumbai. Our salt-free anti-scaling system protects pipelines in Mumbai and Navi Mumbai buildings.',
    keywords: [
        'hard water solution Mumbai',
        'hard water solution for housing societies in Mumbai',
        'pipeline descaling system Mumbai',
        'borewell water treatment Mumbai',
        'apartment water treatment Mumbai',
        'Navi Mumbai hard water solution',
        'salt free water softener Mumbai'
    ]
};

export default function MumbaiHousingSocietiesPage() {
    return (
        <SolutionLandingPage
            title="Hard Water Solution for Housing Societies in Mumbai"
            description="Proven electronic descaling technology for the unique hard water challenges faced by housing societies and high-rises in Mumbai and Navi Mumbai."
            benefitTitle="Protect your Mumbai Property"
            benefitText="Mumbai's infrastructure and varying water sources (Municipal + Borewell) can lead to severe scaling in high-rise pipelines. Ekotex provides a specialized, space-saving, and 'Zero-Maintenance' solution that fits perfectly into the busy lifestyle of Mumbai complexes."
            features={[
                "Tailored for Mumbai building pump sets",
                "Space-saving compact wall-mount design",
                "Works for both BMC and Borewell water",
                "Zero salt maintenance or water wastage",
                "Trusted by societies across Navi Mumbai & Thane",
                "Protects expensive geysers and plumbing"
            ]}
            imageUrl="/Hero.png"
        />
    );
}
