import SolutionLandingPage from '@/components/SolutionLandingPage';

export const metadata = {
    title: 'Salt-Free Water Softener Alternative for Buildings | Ekotex India',
    description: 'Looking for a salt-free water softener for your building? Our electronic descaler offers better protection without the hassle of salt or chemicals.',
};

export default function BuildingsSoftenerPage() {
    return (
        <SolutionLandingPage
            title="Salt-Free Water Softener for Buildings"
            description="The smarter, maintenance-free alternative to traditional salt-based water softeners for commercial and residential buildings."
            benefitTitle="Technology Beyond Traditional Softening"
            benefitText="Traditional softeners replace minerals with salt, which can be harmful to health and the environment. Ekotex uses high-frequency electronic pulses to neutralize the bonding ability of limescale, providing the benefits of soft water without the drawbacks of salt."
            features={[
                "No salt bags to buy, store, or carry",
                "Healthy drinking water with essential minerals intact",
                "Better for skin and hair health",
                "Protects solar heaters and cooling towers",
                "Lower operating costs than ionic softeners",
                "Environmentally responsible solution"
            ]}
            imageUrl="/BackgroundEko.png"
        />
    );
}
