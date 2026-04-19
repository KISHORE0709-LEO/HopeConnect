import React from "react";

const MainDashboard = () => {
    return (
        <div className="container-tight px-6 pt-8 pb-10 mx-auto w-full max-w-screen-xl">
            <h1 className="text-3xl font-bold mb-6">Dashboard Overview</h1>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="p-6 rounded-2xl bg-card border border-border shadow-pop-sm">
                    <p className="text-foreground/70 text-sm font-medium">Active Needs</p>
                    <h2 className="text-3xl font-bold mt-2">124</h2>
                </div>
                <div className="p-6 rounded-2xl bg-card border border-border shadow-pop-sm">
                    <p className="text-foreground/70 text-sm font-medium">Volunteers Deployed</p>
                    <h2 className="text-3xl font-bold mt-2">89</h2>
                </div>
                <div className="p-6 rounded-2xl bg-card border border-border shadow-pop-sm">
                    <p className="text-foreground/70 text-sm font-medium">NGOs Connected</p>
                    <h2 className="text-3xl font-bold mt-2">15</h2>
                </div>
                <div className="p-6 rounded-2xl bg-card border border-border shadow-pop-sm">
                    <p className="text-foreground/70 text-sm font-medium">Avg Response Time</p>
                    <h2 className="text-3xl font-bold mt-2">14m</h2>
                </div>
            </div>
        </div>
    );
};

export default MainDashboard;
