import React from 'react'
import type {Project} from "../types"
import { BotIcon, UserIcon } from 'lucide-react';

interface SidebarProps{
    isMenuOpen:boolean;
    project:Project,
    setProject :(project:Project)=>void;
    isGenerating:boolean;
    setIsGenerating:(isGenerating:boolean)=>void;
}

const Sidebar = ({isMenuOpen,project,setProject,isGenerating,setIsGenerating} : SidebarProps) => {
  return (
    <div className={`h-full sm:max-w-sm rounded-xl bg-gray-900 border-gray-800 transition-all ${isMenuOpen ? "max-sm:w-0 overflow-hidden" : "w-full"} "`}>
        <div className='flex flex-col h-full'>
            {/* message Container */}
            <div className='flex-1 overflow-y-auto no-scrollbar px-3 flex flex-col gap-4'>
                {[...project.conversation,...project.versions].sort((a,b)=>new Date(a.timestamp).getTime()-new Date(b.timestamp).getTime()).map((message)=>{
                    const isMessage="content" in Message;

                    if (isMessage){
                        const msg= message as Message ;
                        const isUser=msg.role==="User";
                        return (
                            <div key={msg.id} className={`flex items-start gap-3 ${isUser ? "justify-end" : "justify-start"}`}>
                                {!isUser && (
                                    <div className='w-8 h-8 rounded-full bg-linear-to-br from-indigo-600 to-indigo-700 flex items-center justify-center'>
                                        <BotIcon className='size-5 text-white'/>
                                    </div>
                                )}
                                <div className={`max-w-[80%] p-2 px-4 rounded-2xl shadow-sm text-sm mt-5 leading-relaxed ${isUser ? "bg-linear-to-r from-indigo-500 to-indigo-600 text-white rounded-tr-none" :"text-gray-800 rounded-tl-none bg-gray-800 text-gray-100"}`}>
                                    {msg.content}
                                </div>
                                {isUser && (
                                    <div className='w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center'>
                                        <UserIcon className='size-5 text-gray-200/>'
                                    </div>
                                )}
                            </div>
                        )
                    }
                    else{
                        const ver = message as Version ;
                        return (
                            <div key={ver.id} className="">
                            </div>
                            {/* #2:22:00 */}
                        )
                    }
                })}
            </div>
            {/* input area */}
            <form action=""></form>

        </div>
    </div>
  )
}

export default Sidebar