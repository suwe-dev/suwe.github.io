export default function Home() {
    return (
        <main className="min-h-screen bg-black text-green-500 font-mono p-6 sm:p-12 text-sm sm:text-base selection:bg-green-500 selection:text-black">
            <div className="max-w-3xl mx-auto space-y-8">
                
                {/* Header / Login Prompt */}
                <div>
                    <p>Fedora Linux 39 (Workstation Edition)</p>
                    <p>Kernel 6.5.6-300.fc39.x86_64 on an x86_64</p>
                    <br />
                    <p>login: suwethan</p>
                    <p>password: *********</p>
                    <p>Last login: {new Date().toDateString()} from 192.168.1.104</p>
                </div>

                {/* Command: whoami */}
                <div>
                    <p className="flex items-center gap-2">
                        <span className="text-green-300">suwethan@fedora:~$</span> 
                        <span className="text-white">whoami</span>
                    </p>
                    <div className="mt-2 text-gray-300 pl-4 border-l-2 border-green-800">
                        <h1 className="text-xl font-bold text-green-400">Suwethan M.</h1>
                        <p className="mt-1">Software Engineer @ TechGenzi | Coimbatore, TN</p>
                        <p className="mt-2 text-gray-400">
                            Full-stack developer focused on high-availability backend systems and clean, server-rendered UIs. 
                            B.E. CSE from Jansons Institute of Technology (Class of 2023).
                        </p>
                    </div>
                </div>

                {/* Command: ls -la /skills */}
                <div>
                    <p className="flex items-center gap-2">
                        <span className="text-green-300">suwethan@fedora:~$</span> 
                        <span className="text-white">ls -la /skills</span>
                    </p>
                    <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-4 pl-4">
                        <div>
                            <p className="text-green-400 font-bold">drwxr-xr-x  backend/</p>
                            <ul className="text-gray-300 ml-4">
                                <li>- Java (Spring Boot)</li>
                                <li>- Python (FastAPI)</li>
                                <li>- Node.js</li>
                                <li>- Apache Kafka</li>
                            </ul>
                        </div>
                        <div>
                            <p className="text-green-400 font-bold">drwxr-xr-x  frontend/</p>
                            <ul className="text-gray-300 ml-4">
                                <li>- TypeScript / Next.js</li>
                                <li>- Shadcn/UI & Hero UI</li>
                                <li>- Server-Rendered Patterns</li>
                            </ul>
                        </div>
                        <div>
                            <p className="text-green-400 font-bold">drwxr-xr-x  devops/</p>
                            <ul className="text-gray-300 ml-4">
                                <li>- Linux (Fedora/Arch)</li>
                                <li>- Podman (Containers)</li>
                                <li>- Zsh / Scripting</li>
                            </ul>
                        </div>
                        <div>
                            <p className="text-green-400 font-bold">drwxr-xr-x  core/</p>
                            <ul className="text-gray-300 ml-4">
                                <li>- Data Structures & Algorithms</li>
                                <li>- Technical SEO / JSON-LD</li>
                                <li>- System Design</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Command: cat projects.txt */}
                <div>
                    <p className="flex items-center gap-2">
                        <span className="text-green-300">suwethan@fedora:~$</span> 
                        <span className="text-white">cat projects.txt</span>
                    </p>
                    <div className="mt-2 space-y-4 pl-4">
                        <div className="border border-green-800 p-4">
                            <h3 className="text-green-400 font-bold">Adithya Clothing System</h3>
                            <p className="text-gray-400 text-sm mt-1">Next.js | Prisma | Barcode Integration</p>
                            <p className="text-gray-300 mt-2 text-sm">
                                Comprehensive inventory and billing management software. Engineered complex barcode 
                                billing logic and unified product schemas for seamless updates.
                            </p>
                        </div>
                        <div className="border border-green-800 p-4">
                            <h3 className="text-green-400 font-bold">Distributed Messaging Platform</h3>
                            <p className="text-gray-400 text-sm mt-1">Apache Kafka | Async Architecture</p>
                            <p className="text-gray-300 mt-2 text-sm">
                                High-throughput asynchronous messaging product handling WhatsApp, SMS, and Email delivery 
                                with robust retry and failover mechanisms.
                            </p>
                        </div>
                        <div className="border border-green-800 p-4">
                            <h3 className="text-green-400 font-bold">Vendhan Crackers Enquiries</h3>
                            <p className="text-gray-400 text-sm mt-1">Next.js | Advanced SEO</p>
                            <p className="text-gray-300 mt-2 text-sm">
                                Client-facing enquiry portal featuring strict SEO compliance, standard metadata management, 
                                and dynamic JSON-LD markup.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Command: echo $AWARDS */}
                <div>
                    <p className="flex items-center gap-2">
                        <span className="text-green-300">suwethan@fedora:~$</span> 
                        <span className="text-white">echo $AWARDS</span>
                    </p>
                    <div className="mt-2 text-gray-300 pl-4">
                        <p>🏆 Employee of the Month (Feb 2025) @ TechGenzi</p>
                        <p className="text-sm text-gray-400 mt-1">Awarded for outstanding performance and delivery in maintaining the HRMS backend solution.</p>
                    </div>
                </div>

                {/* Blinking Cursor */}
                <div className="flex items-center gap-2 pt-4">
                    <span className="text-green-300">suwethan@fedora:~$</span>
                    <span className="w-2 h-5 bg-white animate-pulse"></span>
                </div>
            </div>
        </main>
    );
}
