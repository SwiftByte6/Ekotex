import SolutionLandingPage from '@/components/SolutionLandingPage';

export const metadata = {
    title: 'Pipeline Descaling System for Apartments | Limescale Removal India',
    description: 'Eco-friendly apartment pipeline descaling system. Protect your high-rise building plumbing from calcium buildup without chemicals or salt.',
};

export default function ApartmentDescalingPage() {
    return (
        <SolutionLandingPage
            title="Pipeline Descaling System for Apartments"
            description="Modern, electronic scale control system designed specifically for the complex plumbing of apartment complexes."
            benefitTitle="Centralized Protection for Every Flat"
            benefitText="Apartment buildings with centralized water heating or long pipeline runs are particularly vulnerable to scaling. Our system installs on the main supply line and provides consistent mineral treatment to every individual flat in the building."
            features={[
                "Treats all flats from a single installation point",
                "Prevents pressure drops caused by internal scaling",
                "Extends the life of expensive building HVAC systems",
                "Significant reduction in common area plumbing costs",
                "Zero environmental impact - no runoff or brine",
                "Compact design requiring minimal space"
            ]}
            imageUrl="/CommercialBanner.png"
        />
    );
}
