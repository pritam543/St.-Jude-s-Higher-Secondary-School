import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, GraduationCap, FileCheck, PhoneCall, MapPin, ArrowUpRight } from "lucide-react";
import { schoolInfo } from "../data/schoolData";

const QUICK_PROMPTS = [
  { label: "Admissions 2026–27", query: "How can I apply for admission?" },
  { label: "Verify TC Online", query: "How do I verify a Transfer Certificate (TC)?" },
  { label: "CBSE & School Info", query: "Tell me about CBSE affiliation, timings and address." },
  { label: "Contact Office", query: "What is the school phone number and email?" },
];

function getBotReply(rawText) {
  const q = rawText.toLowerCase().trim();

  if (/(admission|apply|enroll|nursery|class xi|class 11|fees|seat|registration|form)/i.test(q)) {
    return {
      text: `Admissions for Academic Session 2026–27 at ${schoolInfo.name} (Nursery to Class XII — Science, Commerce & Humanities) are open. You can submit an instant online Admission Enquiry right here on our website, and our Admissions Desk will call you with interaction & interaction-schedule details.`,
      action: { label: "Open Admission Form", type: "open_admission" },
    };
  }

  if (/(tc|transfer|certificate|scholar|verify|verification|leaving)/i.test(q)) {
    return {
      text: `You can verify any issued Transfer Certificate (TC) online using the Student's Scholar / Admission Number or TC Serial Number (e.g., SJHS/2025/1042) as per CBSE Affiliation guidelines.`,
      action: { label: "Go to TC Verification", type: "open_tc" },
    };
  }

  if (/(cbse|affiliation|board|disclosure|mandatory|result|topper|book list|annual report)/i.test(q)) {
    return {
      text: `${schoolInfo.name} is affiliated with CBSE, New Delhi (Affiliation No. ${schoolInfo.affiliationNo}). Celebrating "${schoolInfo.milestone}", all mandatory CBSE disclosures, book lists, and annual reports are available in our Mandatory Public Disclosure portal.`,
      action: { label: "Open Public Disclosure", type: "open_disclosure" },
    };
  }

  if (/(principal|manager|president|bishop|teresa|thomas|shibu|leadership|management|founded|history|1985)/i.test(q)) {
    return {
      text: `Founded in ${schoolInfo.established}, St. Jude's H.S. School is managed under the Khandwa Diocesan Educational Society (President: Most Rev. Bp. Augustine Madathikunnel) with Rev. Fr. Thomas Madickyankal as Manager and Rev. Sr. Teresa D'Souza as Principal.`,
    };
  }

  if (/(address|location|where|khargone|mangrul|road|map|reach|campus|facilities|lab|sports)/i.test(q)) {
    return {
      text: `Our campus is located at ${schoolInfo.address}. We offer smart classrooms, composite & senior science/computer labs, a rich library, indoor stadium, basketball & badminton courts, and holistic co-curricular programs.`,
      action: { label: "Jump to Contact & Map", type: "scroll_contact" },
    };
  }

  if (/(phone|call|contact|email|mail|timing|office|hours|number|helpline)/i.test(q)) {
    return {
      text: `You can reach our Administrative Office at ${schoolInfo.phone} or email us at ${schoolInfo.email} during school office hours (Monday – Saturday, 8:30 AM – 2:30 PM). You can also send a direct query through the Contact Desk.`,
      action: { label: "Open Contact Desk", type: "scroll_contact" },
    };
  }

  if (/(hi|hello|namaste|hey|good morning|good afternoon|good evening|help)/i.test(q)) {
    return {
      text: `Namaste! Welcome to ${schoolInfo.name}, Khargone ("${schoolInfo.motto}"). How may I assist you today with Admissions, TC Verification, CBSE Disclosures, or Campus Information?`,
    };
  }

  return {
    text: `Thank you for reaching out to ${schoolInfo.name} (CBSE Aff. No. ${schoolInfo.affiliationNo}). For specific academic or administrative assistance, you can call ${schoolInfo.phone}, email ${schoolInfo.email}, or choose one of the quick options below.`,
    action: { label: "Open Admission Form", type: "open_admission" },
  };
}

export default function SchoolChatbot({ onOpenAdmission, onNavigate }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: `Namaste! Welcome to St. Jude's H.S. School, Khargone. Ask me anything about Admissions (2026–27), TC Verification, CBSE Disclosures, or Campus details.`,
      time: "Now",
    },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  const handleSend = (customQuery) => {
    const text = (typeof customQuery === "string" ? customQuery : input).trim();
    if (!text) return;

    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const userMsg = { id: Date.now(), sender: "user", text, time: now };
    const reply = getBotReply(text);
    const botMsg = {
      id: Date.now() + 1,
      sender: "bot",
      text: reply.text,
      action: reply.action,
      time: now,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    if (typeof customQuery !== "string") setInput("");
  };

  const handleAction = (action) => {
    if (!action) return;
    setOpen(false);
    if (action.type === "open_admission" && onOpenAdmission) {
      onOpenAdmission();
    } else if (action.type === "open_tc" && onNavigate) {
      onNavigate("#tc");
    } else if (action.type === "open_disclosure" && onNavigate) {
      onNavigate("#disclosure");
    } else if (action.type === "scroll_contact") {
      if (onNavigate && window.location.hash && window.location.hash !== "#contact") {
        onNavigate("#contact");
      } else {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[9999] flex flex-col items-end font-sans">
      {/* Chat Window */}
      {open && (
        <div
          className="mb-3 w-[340px] sm:w-[375px] rounded-2xl overflow-hidden shadow-2xl border border-[#C8A24E]/50 bg-[#FCF7EE] text-[#2B1615] flex flex-col transition-all duration-300"
          style={{ boxShadow: "0 20px 50px -12px rgba(43, 22, 21, 0.45)" }}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#541213] via-[#7A2021] to-[#541213] px-4 py-3.5 text-[#F6EBD9] flex items-center justify-between border-b border-[#C8A24E]/40">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#C8A24E]/20 border border-[#E5C158]/60 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-[#E5C158]" />
              </div>
              <div>
                <h4 className="font-cinzel text-xs sm:text-sm font-bold tracking-wide text-[#F6EBD9] leading-tight">
                  St. Jude&apos;s AI Helpdesk
                </h4>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] uppercase tracking-widest text-[#E5C158]/90">
                    CBSE Aff. 1030166 • Online
                  </span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close school assistant"
              className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-[#F6EBD9]/80 hover:text-white transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Feed */}
          <div className="p-3.5 h-[300px] overflow-y-auto space-y-3 bg-[#F6EBD9]/55">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed shadow-sm ${
                    m.sender === "user"
                      ? "bg-[#7A2021] text-[#F6EBD9] rounded-br-sm"
                      : "bg-[#FCF7EE] text-[#2B1615] border border-[#7A2021]/15 rounded-bl-sm"
                  }`}
                >
                  <p>{m.text}</p>
                  {m.action && (
                    <button
                      type="button"
                      onClick={() => handleAction(m.action)}
                      className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#7A2021] hover:bg-[#541213] text-[#E5C158] text-[11px] font-semibold tracking-wide transition cursor-pointer"
                    >
                      {m.action.label} <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <span className="text-[10px] text-[#5C3A38]/70 mt-1 px-1">{m.time}</span>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Quick Topic Chips */}
          <div className="px-3 py-2 bg-[#F6EBD9] border-t border-[#7A2021]/10 flex gap-1.5 overflow-x-auto no-scrollbar">
            {QUICK_PROMPTS.map((qp) => (
              <button
                key={qp.label}
                type="button"
                onClick={() => handleSend(qp.query)}
                className="shrink-0 px-2.5 py-1 rounded-full bg-[#FCF7EE] hover:bg-[#7A2021] text-[#7A2021] hover:text-[#F6EBD9] border border-[#7A2021]/25 text-[11px] font-medium transition cursor-pointer"
              >
                {qp.label}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-2.5 bg-[#FCF7EE] border-t border-[#7A2021]/15 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about admissions, TC, timings..."
              className="flex-1 px-3.5 py-2 rounded-full bg-[#F6EBD9]/80 border border-[#7A2021]/20 text-xs text-[#2B1615] placeholder:text-[#5C3A38]/60 focus:outline-none focus:border-[#7A2021]"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="w-9 h-9 rounded-full bg-[#7A2021] hover:bg-[#541213] text-[#E5C158] flex items-center justify-center shadow-sm transition cursor-pointer shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Pill Button (Fixed Bottom-Right on Every Page/Tab) */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Toggle St. Jude's AI Assistant"
        className="group flex items-center gap-2.5 pl-3.5 pr-4 py-3 rounded-full bg-gradient-to-r from-[#541213] via-[#7A2021] to-[#541213] text-[#F6EBD9] border border-[#E5C158]/60 shadow-xl hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 cursor-pointer"
        style={{ boxShadow: "0 12px 30px -6px rgba(84, 18, 19, 0.55)" }}
      >
        <span className="w-8 h-8 rounded-full bg-[#E5C158] text-[#541213] flex items-center justify-center shadow-inner">
          {open ? <X className="w-4 h-4 stroke-[2.5]" /> : <MessageSquare className="w-4 h-4 stroke-[2.2]" />}
        </span>
        <div className="text-left leading-tight">
          <span className="block font-cinzel text-xs font-bold tracking-wider text-[#F6EBD9]">
            {open ? "Close Helpdesk" : "Ask St. Jude's"}
          </span>
          {!open && (
            <span className="block text-[10px] text-[#E5C158] tracking-wide">
              AI School Assistant
            </span>
          )}
        </div>
      </button>
    </div>
  );
}
