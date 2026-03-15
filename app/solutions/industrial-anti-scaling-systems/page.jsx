import SolutionLandingPage from '@/components/SolutionLandingPage';

export const metadata = {
    title: 'Industrial Anti-Scaling Systems | Heat Exchanger & Boiler Protection',
    description: 'Heavy-duty industrial anti-scaling systems for factories, boilers, and heat exchangers. Reduce downtime and energy costs with Ekotex.',
};

export default function IndustrialScalingPage() {
    return (
        <SolutionLandingPage
            title="Industrial Anti-Scaling Systems"
            description="High-capacity electronic descaling solutions for heavy industry, manufacturing plants, and cooling systems."
            benefitTitle="Maximized Industrial Efficiency"
            benefitText="Scaling in industrial boilers, heat exchangers, and cooling systems can lead to massive energy waste and expensive downtime. Our industrial-grade systems provide a robust, non-intrusive solution to keep your machinery running at peak efficiency."
            features={[
                "Protects heat exchangers and boiler tubes",
                "Significantly reduces energy consumption",
                "Eliminates the need for acid cleaning/descaling",
                "Non-intrusive installation - no pipe cutting",
                "Scalable solutions for any pipe diameter",
                "Durable construction for harsh environments"
            ]}
            imageUrl="/indusBackgrounf.png"
        />
    );
}
