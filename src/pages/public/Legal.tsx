import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Shield, FileText, Lock, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

const sections = [
    {
        id: "privacy",
        icon: Shield,
        title: "Privacy Policy",
        content: "Here at HopeConnect, we take your privacy incredibly seriously. We only collect the minimal amount of data necessary to match community needs with volunteer efforts. Your location and contact information are encrypted and never sold or shared with any third party that isn't actively working to resolve your request."
    },
    {
        id: "terms",
        icon: FileText,
        title: "Terms of Service",
        content: "By using the HopeConnect platform, you agree to treat the community with respect. Deliberately misreporting emergencies, abusing the volunteer notification system, or harassing community members will result in immediate prohibition from the platform."
    },
    {
        id: "data-ethics",
        icon: Activity,
        title: "Data Ethics & AI",
        content: "Our AI systems (Gemini and Vertex AI) process natural language reports to intelligently categorize needs and match them to NGOs. Our models are strictly constrained and unbiased. We do not use user reports to train generic web algorithms. All analysis is locally contextualized."
    },
    {
        id: "security",
        icon: Lock,
        title: "Security Measures",
        content: "The HopeConnect infrastructure is built on enterprise-grade Google Cloud architecture. All databases are securely isolated, endpoints are rate-limited, and data in transit is protected via modern cryptography. Rest assured, your data is safe with us."
    }
];

const Legal = () => {
    const { hash } = useLocation();

    useEffect(() => {
        if (hash) {
            const id = hash.replace("#", "");
            setTimeout(() => {
                const element = document.getElementById(id);
                if (element) {
                    element.scrollIntoView({ behavior: "smooth", block: "start" });
                }
            }, 100);
        } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }, [hash]);

    return (
        <div className="min-h-screen bg-background pb-24">
            <div className="container-tight mx-auto pt-16 pb-6 mt-16 md:mt-24">
                <div className="text-center mb-16 flex flex-col items-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground border-2 border-foreground shadow-pop-sm text-sm font-bold mb-8">
                        <Shield size={18} /> Legal & Privacy
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tight leading-tight text-foreground max-w-4xl text-balance">
                        Clear terms,{" "}
                        <span className="bg-primary text-primary-foreground px-4 py-2 rounded-2xl border-2 border-foreground shadow-pop inline-block -rotate-1 hover:rotate-3 transition-transform duration-300">
                            zero jargon
                        </span>
                        .
                    </h1>
                    <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground font-medium leading-relaxed">
                        We believe trust is the foundation of community support. We don't hide behind legalese.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto space-y-12">
                    {sections.map((section) => {
                        const Icon = section.icon;
                        return (
                            <section 
                                key={section.id} 
                                id={section.id} 
                                className={cn(
                                    "scroll-mt-32 p-8 md:p-10 rounded-[2rem] border-2 border-foreground shadow-pop bg-card transition-all duration-500",
                                    hash === `#${section.id}` ? "ring-4 ring-primary shadow-pop-lg -translate-y-2" : "hover:-translate-y-1"
                                )}
                            >
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="grid place-items-center rounded-2xl border-2 border-foreground shadow-[3px_3px_0_0_hsl(0,0%,8%)] shrink-0 w-16 h-16 bg-primary text-primary-foreground">
                                        <Icon size={28} strokeWidth={2.5} />
                                    </div>
                                    <h2 className="text-3xl font-black tracking-tight text-foreground">{section.title}</h2>
                                </div>
                                <p className="text-lg text-foreground/80 font-medium leading-relaxed">
                                    {section.content}
                                </p>
                            </section>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Legal;
