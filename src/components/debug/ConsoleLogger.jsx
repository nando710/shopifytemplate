import React, { useState, useEffect } from 'react';
import { Terminal, X, Trash2 } from 'lucide-react';

export default function ConsoleLogger() {
    const [logs, setLogs] = useState([]);
    const [isOpen, setIsOpen] = useState(false);
    const [hasUnread, setHasUnread] = useState(false);

    useEffect(() => {
        const originalLog = console.log;
        const originalError = console.error;
        const originalWarn = console.warn;

        const addLog = (type, args) => {
            const message = args.map(arg => {
                if (typeof arg === 'object') {
                    try {
                        return JSON.stringify(arg, null, 2);
                    } catch (e) {
                        return String(arg);
                    }
                }
                return String(arg);
            }).join(' ');

            setLogs(prev => [...prev.slice(-49), { type, message, timestamp: new Date().toLocaleTimeString() }]);
            if (!isOpen) setHasUnread(true);
        };

        console.log = (...args) => {
            originalLog(...args);
            addLog('log', args);
        };

        console.error = (...args) => {
            originalError(...args);
            addLog('error', args);
        };

        console.warn = (...args) => {
            originalWarn(...args);
            addLog('warn', args);
        };

        return () => {
            console.log = originalLog;
            console.error = originalError;
            console.warn = originalWarn;
        };
    }, [isOpen]);

    const toggleOpen = () => {
        setIsOpen(!isOpen);
        if (!isOpen) setHasUnread(false);
    };

    return (
        <div className="fixed bottom-4 left-4 z-[10000] font-mono text-xs">
            {/* Toggle Button */}
            <button
                onClick={toggleOpen}
                className={`w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-colors relative ${hasUnread ? 'bg-red-600 text-white animate-pulse' : 'bg-black border border-gray-700 text-green-400'
                    }`}
            >
                <Terminal size={20} />
                {hasUnread && (
                    <span className="absolute top-0 right-0 w-3 h-3 bg-red-400 rounded-full border border-black"></span>
                )}
            </button>

            {/* Logs Window */}
            {isOpen && (
                <div className="absolute bottom-16 left-0 w-[80vw] md:w-[400px] h-[50vh] bg-neutral-900 border border-gray-700 rounded-lg shadow-2xl flex flex-col overflow-hidden">
                    {/* Header */}
                    <div className="bg-neutral-800 p-2 flex justify-between items-center border-b border-gray-700">
                        <span className="text-gray-400 font-bold px-2">Console Output</span>
                        <div className="flex gap-2">
                            <button onClick={() => setLogs([])} className="p-1 hover:text-red-400 text-gray-400">
                                <Trash2 size={16} />
                            </button>
                            <button onClick={toggleOpen} className="p-1 hover:text-white text-gray-400">
                                <X size={16} />
                            </button>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-auto p-2 space-y-1 bg-black/90">
                        {logs.length === 0 && <div className="text-gray-600 italic p-2">No logs captured yet...</div>}
                        {logs.map((log, i) => (
                            <div key={i} className={`border-b border-white/10 pb-1 break-words ${log.type === 'error' ? 'text-red-400' :
                                    log.type === 'warn' ? 'text-yellow-400' : 'text-green-400'
                                }`}>
                                <span className="opacity-50 mr-2">[{log.timestamp}]</span>
                                {log.message}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
