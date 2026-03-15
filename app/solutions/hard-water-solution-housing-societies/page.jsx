import SolutionLandingPage from '@/components/SolutionLandingPage';

export const metadata = {
    title: 'Hard Water Solution for Housing Societies | Pipeline Maintenance Savings',
    description: 'Prevent pipeline scaling in large housing societies. Our salt-free water descaler protects geysers, taps, and appliances for hundreds of flats simultaneously.',
};

export default function HousingSocietiesPage() {
    return (
        <SolutionLandingPage
            title="Hard Water Solution for Housing Societies"
            description="Protect your entire society's plumbing infrastructure from calcium buildup and scaling damage with one centralized system."
            benefitTitle="Zero Maintenance Solution for Large Societies"
            benefitText="Large housing societies often face massive maintenance costs due to hard water scaling in common pipelines, overhead tanks, and individual apartment appliances. Traditional salt-based softeners are expensive to maintain and waste thousands of liters of water."
            features={[
                "Eliminates scale buildup in common pipelines",
                "Reduces maintenance costs by up to 40%",
                "Protects expensive geysers and washing machines",
                "Prevents clogging in taps and showers",
                "Eco-friendly, chemical-free, and salt-free",
                "Easy installation on the main inlet line"
            ]}
            imageUrl="/mockup.png"
        />
    );
}
