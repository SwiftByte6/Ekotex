import SolutionLandingPage from '@/components/SolutionLandingPage';

export const metadata = {
    title: 'Borewell Water Scaling Solution | Deep Well Water Treatment India',
    description: 'High calcium borewell water causing scale? Our electronic descaler treats borewell water at the source, preventing lime scale in your entire building.',
    keywords: [
        'borewell water scaling solution',
        'borewell hard water treatment',
        'borewell pipeline scaling problem',
        'borewell water calcium buildup solution',
        'borewell water descaling system',
        'hard water problem borewell water',
        'borewell water treatment for apartments',
        'borewell hard water solution India'
    ]
};

export default function BorewellSolutionPage() {
    return (
        <SolutionLandingPage
            title="Borewell Water Scaling Solution"
            description="The ultimate solution for high-calcium borewell water that damages pipes, fixtures, and appliances."
            benefitTitle="Tame the Hardest Borewell Water"
            benefitText="Borewell water in India is notorious for high mineral content that leads to rapid scaling in plumbing. Our technology changes the structure of these minerals, preventing them from sticking to surfaces without removing essential minerals like calcium and magnesium."
            features={[
                "Effective for high TDS borewell water",
                "Prevents 'white patches' on bathroom fixtures",
                "Protects submersible pumps from scaling",
                "No water wastage during treatment",
                "Maintains natural mineral taste of water",
                "Works 24/7 with zero human intervention"
            ]}
            imageUrl="/Agri.png"
        />
    );
}
