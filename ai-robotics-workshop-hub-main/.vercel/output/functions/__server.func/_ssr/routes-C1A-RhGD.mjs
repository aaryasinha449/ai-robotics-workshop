import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { C as Brain, E as Award, S as CalendarDays, T as BookOpen, _ as Cpu, a as Trophy, b as CircleCheck, c as Phone, d as Mail, f as LoaderCircle, g as Flame, h as GraduationCap, i as UserCheck, l as Monitor, m as IndianRupee, n as Video, o as Sparkles, p as Lightbulb, r as Users, s as Rocket, t as Wrench, u as MapPin, v as CodeXml, w as Bot, x as ChevronDown, y as Clock } from "../_libs/lucide-react.mjs";
import { t as axios } from "../_libs/axios+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-C1A-RhGD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function HeroSection({ onEnrollClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative overflow-hidden bg-gradient-hero pt-20 pb-24 md:pt-28 md:pb-32",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-accent/20 blur-3xl animate-pulse",
				style: { animationDuration: "4s" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-primary/20 blur-3xl animate-pulse",
				style: { animationDuration: "5s" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[100px] mix-blend-multiply" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container relative mx-auto grid items-center gap-12 px-4 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6 text-center md:text-left",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-2 rounded-full bg-card/70 px-4 py-1.5 text-sm font-semibold text-primary shadow-soft backdrop-blur",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" }), " Summer 2026 Batch · Limited Seats"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "text-4xl font-extrabold leading-tight tracking-tight text-foreground md:text-6xl",
							children: [
								"AI & Robotics",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "bg-gradient-primary bg-clip-text text-transparent",
									children: "Summer Workshop"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mx-auto max-w-xl text-lg text-muted-foreground md:mx-0",
							children: "Join our 4-week AI & Robotics Summer Workshop and explore the exciting world of artificial intelligence, coding, and robotics through fun hands-on activities and projects."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col items-center gap-4 sm:flex-row md:justify-start",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: onEnrollClick,
								className: "rounded-full bg-gradient-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 hover:shadow-lg",
								children: "Enroll Now →"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#details",
								className: "rounded-full border border-border bg-card/60 px-8 py-4 text-base font-semibold text-foreground backdrop-blur transition-colors hover:bg-card",
								children: "Learn More"
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mx-auto w-full max-w-md animate-fade-in-up",
					style: { animationDelay: "300ms" },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute -left-12 top-10 hidden sm:flex items-center gap-2 rounded-xl bg-card/90 px-3 py-2 shadow-lg backdrop-blur-md animate-float border border-border/50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-4 w-4 text-blue-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold",
								children: "AI Learning"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute -right-8 top-32 hidden sm:flex items-center gap-2 rounded-xl bg-card/90 px-3 py-2 shadow-lg backdrop-blur-md animate-float border border-border/50",
							style: { animationDelay: "1s" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cpu, { className: "h-4 w-4 text-purple-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold",
								children: "Robotics Projects"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute -left-8 bottom-32 hidden sm:flex items-center gap-2 rounded-xl bg-card/90 px-3 py-2 shadow-lg backdrop-blur-md animate-float border border-border/50",
							style: { animationDelay: "2s" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "h-4 w-4 text-orange-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold",
								children: "Live Classes"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute -right-4 bottom-12 hidden sm:flex items-center gap-2 rounded-xl bg-card/90 px-3 py-2 shadow-lg backdrop-blur-md animate-float border border-border/50",
							style: { animationDelay: "1.5s" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-4 w-4 text-green-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold",
								children: "Certificate"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative aspect-square rounded-[2rem] bg-gradient-card p-8 shadow-2xl transition-transform duration-500 hover:scale-[1.02]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 rounded-[2rem] bg-gradient-primary opacity-10" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								viewBox: "0 0 200 200",
								className: "relative h-full w-full",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
										id: "bot",
										x1: "0",
										y1: "0",
										x2: "1",
										y2: "1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
											offset: "0%",
											stopColor: "oklch(0.68 0.18 250)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
											offset: "100%",
											stopColor: "oklch(0.72 0.19 320)"
										})]
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: "100",
										y1: "30",
										x2: "100",
										y2: "55",
										stroke: "oklch(0.5 0.1 250)",
										strokeWidth: "3"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "100",
										cy: "28",
										r: "6",
										fill: "oklch(0.78 0.2 60)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
										x: "55",
										y: "55",
										width: "90",
										height: "75",
										rx: "18",
										fill: "url(#bot)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "80",
										cy: "90",
										r: "10",
										fill: "white"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "120",
										cy: "90",
										r: "10",
										fill: "white"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "80",
										cy: "92",
										r: "5",
										fill: "oklch(0.3 0.1 260)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "120",
										cy: "92",
										r: "5",
										fill: "oklch(0.3 0.1 260)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: "M 80 112 Q 100 125 120 112",
										stroke: "white",
										strokeWidth: "3",
										fill: "none",
										strokeLinecap: "round"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
										x: "65",
										y: "135",
										width: "70",
										height: "45",
										rx: "10",
										fill: "oklch(0.78 0.13 220)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "85",
										cy: "158",
										r: "4",
										fill: "oklch(0.78 0.2 60)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "100",
										cy: "158",
										r: "4",
										fill: "oklch(0.72 0.2 145)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "115",
										cy: "158",
										r: "4",
										fill: "oklch(0.7 0.22 25)"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute -top-4 -right-4 rounded-2xl bg-card px-4 py-3 shadow-lg border border-border/50 animate-float",
							style: { animationDelay: "0.5s" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Start Date"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-bold text-foreground",
								children: "15 July 2026"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute -bottom-4 -left-4 rounded-2xl bg-card px-4 py-3 shadow-lg border border-border/50 animate-float",
							style: { animationDelay: "2.5s" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Workshop Fee"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-bold text-foreground",
								children: "₹2,999"
							})]
						})
					]
				})]
			})
		]
	});
}
var details = [
	{
		label: "Age Group",
		value: "8 – 14 Years",
		subtitle: "Perfect for young innovators",
		Icon: Users
	},
	{
		label: "Duration",
		value: "4 Weeks",
		subtitle: "Structured learning journey",
		Icon: Clock
	},
	{
		label: "Mode",
		value: "Online",
		subtitle: "Learn from anywhere",
		Icon: Monitor
	},
	{
		label: "Fee",
		value: "₹2,999",
		subtitle: "Affordable education",
		Icon: IndianRupee
	},
	{
		label: "Start Date",
		value: "15 July 2026",
		subtitle: "Limited seats available",
		Icon: CalendarDays
	}
];
function WorkshopDetails() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "details",
		className: "bg-background py-20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container mx-auto px-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto mb-16 max-w-2xl text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-3xl font-bold text-foreground md:text-4xl animate-fade-in-up",
					children: "Workshop at a Glance"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-lg text-muted-foreground animate-fade-in-up",
					style: { animationDelay: "100ms" },
					children: "Everything you need to know about the program — packed into one place."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-5",
				children: details.map(({ label, value, subtitle, Icon }, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "group relative overflow-hidden rounded-2xl border border-border bg-card p-6 text-center shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-primary/30 animate-fade-in-up",
					style: {
						animationDelay: `${200 + index * 100}ms`,
						animationFillMode: "both"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative z-10",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mx-auto mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-7 w-7" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold uppercase tracking-wider text-primary mb-2",
								children: label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-2 text-2xl font-bold tracking-tight text-foreground",
								children: value
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-muted-foreground",
								children: subtitle
							})
						]
					})]
				}, label))
			})]
		})
	});
}
var outcomes = [
	{
		title: "Understand AI Fundamentals",
		description: "Grasp the core concepts of artificial intelligence and how it shapes our world.",
		Icon: Brain
	},
	{
		title: "Learn Robotics Basics",
		description: "Discover how robots sense, think, and act using sensors and motors.",
		Icon: Bot
	},
	{
		title: "Beginner-Friendly Programming",
		description: "Write your first lines of code with simple, visual programming concepts.",
		Icon: CodeXml
	},
	{
		title: "Build Real Projects",
		description: "Create hands-on AI and robotics projects from scratch, step by step.",
		Icon: Wrench
	},
	{
		title: "Sharpen Problem-Solving",
		description: "Boost logical thinking through engaging puzzles and challenges.",
		Icon: Lightbulb
	},
	{
		title: "Final Mini Project",
		description: "Showcase everything you've learned with a capstone AI & Robotics build.",
		Icon: Trophy
	}
];
function LearningOutcomes() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "outcomes",
		className: "bg-muted/40 py-20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container mx-auto px-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto mb-16 max-w-2xl text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-primary animate-fade-in-up",
						children: "What You'll Learn"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 text-3xl font-bold text-foreground md:text-4xl animate-fade-in-up",
						style: { animationDelay: "100ms" },
						children: "Skills Built for the Future"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-lg text-muted-foreground animate-fade-in-up",
						style: { animationDelay: "200ms" },
						children: "Six powerful outcomes designed to spark curiosity and build real confidence."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-6 md:grid-cols-2 lg:grid-cols-3",
				children: outcomes.map(({ title, description, Icon }, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-primary/40 animate-fade-in-up",
					style: {
						animationDelay: `${300 + index * 100}ms`,
						animationFillMode: "both"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 h-1 w-0 bg-gradient-primary transition-all duration-500 group-hover:w-full" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between mb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "inline-flex h-14 w-14 items-center justify-center rounded-xl bg-accent/30 text-primary transition-all duration-300 group-hover:bg-gradient-primary group-hover:text-primary-foreground group-hover:scale-110 shadow-sm",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-7 w-7" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-6 w-6 text-green-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors",
							children: title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm leading-relaxed text-muted-foreground",
							children: description
						})
					]
				}, title))
			})]
		})
	});
}
var faqs = [
	{
		question: "Do students need prior coding experience?",
		answer: "No, the workshop is designed for beginners. We start from the very basics and build up gradually."
	},
	{
		question: "What equipment is required?",
		answer: "Just a laptop or computer with a stable internet connection. All software we use is free."
	},
	{
		question: "Will participants receive a certificate?",
		answer: "Yes, a completion certificate will be awarded after successfully finishing the workshop and final project."
	},
	{
		question: "How are the classes conducted?",
		answer: "Classes are held live online with experienced mentors, including interactive activities and Q&A."
	}
];
function FAQSection() {
	const [open, setOpen] = (0, import_react.useState)(0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "faq",
		className: "bg-background py-20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container mx-auto max-w-3xl px-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-12 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-3xl font-bold text-foreground md:text-4xl",
					children: "Frequently Asked Questions"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-muted-foreground",
					children: "Got questions? We've got answers."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3",
				children: faqs.map((faq, i) => {
					const isOpen = open === i;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "overflow-hidden rounded-2xl border border-border bg-card shadow-soft",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setOpen(isOpen ? null : i),
							className: "flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-muted/40",
							"aria-expanded": isOpen,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-base font-semibold text-foreground",
								children: faq.question
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `h-5 w-5 shrink-0 text-primary transition-transform ${isOpen ? "rotate-180" : ""}` })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "px-6 pb-5 text-sm leading-relaxed text-muted-foreground",
									children: faq.answer
								})
							})
						})]
					}, faq.question);
				})
			})]
		})
	});
}
var api = axios.create({
	baseURL: "http://localhost:5000",
	headers: { "Content-Type": "application/json" },
	timeout: 1e4
});
var submitEnquiry = async (data) => {
	try {
		return (await api.post("/api/enquiry", data)).data;
	} catch (error) {
		if (axios.isAxiosError(error)) throw new Error(error.response?.data?.message || "Failed to submit registration");
		throw new Error("Something went wrong");
	}
};
var initial = {
	name: "",
	email: "",
	phone: ""
};
function validate(data) {
	const errors = {};
	if (!data.name.trim()) errors.name = "Full name is required";
	else if (data.name.trim().length < 2) errors.name = "Name must be at least 2 characters";
	if (!data.email.trim()) errors.email = "Email is required";
	else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "Enter a valid email address";
	const phoneDigits = data.phone.replace(/\D/g, "");
	if (!data.phone.trim()) errors.phone = "Phone number is required";
	else if (phoneDigits.length < 10 || phoneDigits.length > 15) errors.phone = "Enter a valid phone number";
	return errors;
}
function RegistrationForm() {
	const [form, setForm] = (0, import_react.useState)(initial);
	const [errors, setErrors] = (0, import_react.useState)({});
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [success, setSuccess] = (0, import_react.useState)(false);
	const handleChange = (field, value) => {
		setForm((f) => ({
			...f,
			[field]: value
		}));
		if (errors[field]) setErrors((e) => ({
			...e,
			[field]: void 0
		}));
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		const v = validate(form);
		setErrors(v);
		if (Object.keys(v).length > 0) return;
		setLoading(true);
		try {
			await submitEnquiry(form);
			setSuccess(true);
			setForm(initial);
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "register",
		className: "bg-gradient-hero py-20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container mx-auto px-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-2xl rounded-3xl border border-border bg-card p-8 shadow-glow md:p-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-8 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-3xl font-bold text-foreground md:text-4xl",
						children: "Reserve Your Seat"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-muted-foreground",
						children: "Fill in your details and we'll get back to you with enrollment information."
					})]
				}), success ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-accent/30 p-8 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mx-auto h-14 w-14 text-primary" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 text-xl font-bold text-foreground",
							children: "Registration Submitted Successfully! 🎉"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: "Thank you for registering for the AI & Robotics Summer Workshop."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: "Our team will contact you shortly with enrollment details."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setSuccess(false),
							className: "mt-6 rounded-full bg-card px-6 py-2 text-sm font-semibold text-foreground shadow-soft transition-colors hover:bg-muted",
							children: "Submit another response"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmit,
					noValidate: true,
					className: "space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Full Name",
							id: "name",
							placeholder: "e.g. Aarav Sharma",
							value: form.name,
							error: errors.name,
							onChange: (v) => handleChange("name", v)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Email Address",
							id: "email",
							type: "email",
							placeholder: "you@example.com",
							value: form.email,
							error: errors.email,
							onChange: (v) => handleChange("email", v)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Phone Number",
							id: "phone",
							type: "tel",
							placeholder: "+91 9XXXXXXXXX",
							value: form.phone,
							error: errors.phone,
							onChange: (v) => handleChange("phone", v)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: loading,
							className: "flex w-full items-center justify-center gap-2 rounded-full bg-gradient-primary px-6 py-3.5 text-base font-semibold text-primary-foreground shadow-glow transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70",
							children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-5 w-5 animate-spin" }), " Submitting..."] }) : "Register Now"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-center text-xs text-muted-foreground",
							children: "By registering, you agree to receive workshop-related communication."
						})
					]
				})]
			})
		})
	});
}
function Field({ label, id, value, onChange, error, type = "text", placeholder }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
			htmlFor: id,
			className: "mb-1.5 block text-sm font-semibold text-foreground",
			children: label
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			id,
			type,
			value,
			placeholder,
			onChange: (e) => onChange(e.target.value),
			"aria-invalid": !!error,
			"aria-describedby": error ? `${id}-error` : void 0,
			className: `w-full rounded-xl border bg-background px-4 py-3 text-sm text-foreground transition-colors placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary/40 ${error ? "border-destructive" : "border-border"}`
		}),
		error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			id: `${id}-error`,
			className: "mt-1.5 text-xs text-destructive",
			children: error
		})
	] });
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t border-border bg-card",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container mx-auto px-4 py-12 md:py-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-8 md:grid-cols-3 md:gap-12 items-start",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-start justify-center h-full",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-sm",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "h-6 w-6" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xl font-bold text-foreground",
								children: "AI & Robotics Summer Workshop"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm font-medium text-muted-foreground ml-[3.25rem]",
							children: "Learn • Build • Innovate"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-col items-start md:items-center justify-center h-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-full max-w-[200px]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-sm font-bold uppercase tracking-wider text-foreground mb-4",
								children: "Quick Links"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "space-y-3 text-sm font-medium text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "#details",
										className: "inline-block transition-all hover:text-primary hover:translate-x-1",
										children: "Workshop"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "#outcomes",
										className: "inline-block transition-all hover:text-primary hover:translate-x-1",
										children: "Outcomes"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "#faq",
										className: "inline-block transition-all hover:text-primary hover:translate-x-1",
										children: "FAQs"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "#register",
										className: "inline-block transition-all hover:text-primary hover:translate-x-1",
										children: "Register"
									}) })
								]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-col items-start md:items-end justify-center h-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-full max-w-[200px]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-sm font-bold uppercase tracking-wider text-foreground mb-4",
								children: "Contact"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "space-y-4 text-sm font-medium text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "mailto:hello@rominds.academy",
										className: "group flex items-center gap-3 transition-colors hover:text-primary",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex h-8 w-8 items-center justify-center rounded-lg bg-accent/30 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-4 w-4" })
										}), "hello@rominds.academy"]
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "tel:+919876543210",
										className: "group flex items-center gap-3 transition-colors hover:text-primary",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex h-8 w-8 items-center justify-center rounded-lg bg-accent/30 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" })
										}), "+91 98765 43210"]
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex h-8 w-8 items-center justify-center rounded-lg bg-accent/30 text-primary",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4" })
										}), "Bengaluru, India"]
									})
								]
							})]
						})
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 border-t border-border/60 pt-6 text-center text-sm font-medium text-muted-foreground",
				children: "© 2026 AI & Robotics Summer Workshop. All Rights Reserved."
			})]
		})
	});
}
var stats = [
	{
		value: "500+",
		label: "Students Inspired",
		Icon: Users,
		color: "from-blue-500/20 to-blue-500/5",
		textColor: "text-blue-500"
	},
	{
		value: "4",
		label: "Core Learning Areas",
		Icon: CalendarDays,
		color: "from-purple-500/20 to-purple-500/5",
		textColor: "text-purple-500"
	},
	{
		value: "6+",
		label: "Practical Skills",
		Icon: Rocket,
		color: "from-orange-500/20 to-orange-500/5",
		textColor: "text-orange-500"
	},
	{
		value: "100%",
		label: "Interactive Learning",
		Icon: Award,
		color: "from-green-500/20 to-green-500/5",
		textColor: "text-green-500"
	}
];
function StatisticsSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "relative z-10 -mt-12 px-4 pb-12 sm:-mt-16 sm:pb-20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container mx-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-4",
				children: stats.map((stat, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `group relative overflow-hidden rounded-2xl border border-border/50 bg-card/80 p-6 backdrop-blur-xl shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-border animate-fade-in-up`,
					style: {
						animationDelay: `${index * 150}ms`,
						animationFillMode: "both"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 transition-opacity duration-300 group-hover:opacity-100` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-background/80 shadow-inner ${stat.textColor}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(stat.Icon, { className: "h-7 w-7" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-3xl font-extrabold tracking-tight text-foreground",
							children: stat.value
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-sm font-medium text-muted-foreground",
							children: stat.label
						})] })]
					})]
				}, stat.label))
			})
		})
	});
}
var features = [
	{
		title: "Expert Mentors",
		description: "Learn directly from experienced AI and Robotics educators passionate about teaching.",
		Icon: UserCheck,
		gradient: "from-blue-500/20 via-blue-400/10 to-transparent",
		iconBg: "bg-blue-100 dark:bg-blue-900/40",
		iconColor: "text-blue-600 dark:text-blue-400"
	},
	{
		title: "Hands-On Projects",
		description: "Build practical, real-world projects instead of only focusing on theory.",
		Icon: Wrench,
		gradient: "from-purple-500/20 via-purple-400/10 to-transparent",
		iconBg: "bg-purple-100 dark:bg-purple-900/40",
		iconColor: "text-purple-600 dark:text-purple-400"
	},
	{
		title: "Live Interactive Classes",
		description: "Engaging online sessions with dedicated mentor support to answer all questions.",
		Icon: Video,
		gradient: "from-orange-500/20 via-orange-400/10 to-transparent",
		iconBg: "bg-orange-100 dark:bg-orange-900/40",
		iconColor: "text-orange-600 dark:text-orange-400"
	},
	{
		title: "Completion Certificate",
		description: "Receive a verified certificate to showcase your new skills after successful completion.",
		Icon: GraduationCap,
		gradient: "from-green-500/20 via-green-400/10 to-transparent",
		iconBg: "bg-green-100 dark:bg-green-900/40",
		iconColor: "text-green-600 dark:text-green-400"
	}
];
function WhyParentsChooseSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "bg-background py-20 relative overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[100px]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container relative mx-auto px-4 z-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto mb-16 max-w-2xl text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary mb-4 animate-fade-in-up",
						children: "Trusted by Parents"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl animate-fade-in-up",
						style: {
							animationDelay: "100ms",
							animationFillMode: "both"
						},
						children: "Why Parents Choose This Workshop"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-lg text-muted-foreground animate-fade-in-up",
						style: {
							animationDelay: "200ms",
							animationFillMode: "both"
						},
						children: "We provide a supportive, interactive, and project-driven environment where young minds can thrive."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-8 md:grid-cols-2 lg:grid-cols-4",
				children: features.map((feature, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "group relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-primary/30 animate-fade-in-up",
					style: {
						animationDelay: `${300 + index * 100}ms`,
						animationFillMode: "both"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute inset-0 bg-gradient-to-b ${feature.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative z-10",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl ${feature.iconBg} ${feature.iconColor} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-inner`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(feature.Icon, { className: "h-8 w-8" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mb-3 text-xl font-bold text-foreground transition-colors group-hover:text-primary",
								children: feature.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground leading-relaxed",
								children: feature.description
							})
						]
					})]
				}, feature.title))
			})]
		})]
	});
}
function CountdownSection({ onEnrollClick }) {
	const targetDate = (/* @__PURE__ */ new Date("2026-07-15T23:59:59")).getTime();
	const [timeLeft, setTimeLeft] = (0, import_react.useState)({
		days: 0,
		hours: 0,
		minutes: 0,
		seconds: 0
	});
	(0, import_react.useEffect)(() => {
		const intervalId = setInterval(() => {
			const difference = targetDate - (/* @__PURE__ */ new Date()).getTime();
			if (difference > 0) setTimeLeft({
				days: Math.floor(difference / (1e3 * 60 * 60 * 24)),
				hours: Math.floor(difference % (1e3 * 60 * 60 * 24) / (1e3 * 60 * 60)),
				minutes: Math.floor(difference % (1e3 * 60 * 60) / (1e3 * 60)),
				seconds: Math.floor(difference % (1e3 * 60) / 1e3)
			});
			else clearInterval(intervalId);
		}, 1e3);
		return () => clearInterval(intervalId);
	}, [targetDate]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-background py-20 relative overflow-hidden",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container mx-auto px-4 relative z-10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-4xl text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-2 rounded-full bg-destructive/10 px-4 py-1.5 text-sm font-semibold text-destructive mb-6 animate-fade-in-up",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4" }), " ⏰ Enrollment Closing Soon"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-3xl font-bold tracking-tight text-foreground md:text-5xl mb-4 animate-fade-in-up",
						style: {
							animationDelay: "100ms",
							animationFillMode: "both"
						},
						children: "Reserve Your Seat Before Registration Ends"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-lg text-muted-foreground mb-12 animate-fade-in-up",
						style: {
							animationDelay: "200ms",
							animationFillMode: "both"
						},
						children: "Join the AI & Robotics Summer Workshop and secure your spot before admissions close."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative mx-auto max-w-3xl rounded-[2rem] bg-gradient-to-br from-primary/20 via-primary/5 to-transparent p-1 animate-fade-in-up",
						style: {
							animationDelay: "300ms",
							animationFillMode: "both"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-[1.9rem] bg-card/80 backdrop-blur-xl p-8 md:p-12 shadow-glow border border-border/50",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 gap-4 sm:grid-cols-4 md:gap-8 mb-10",
									children: [
										{
											label: "Days",
											value: timeLeft.days
										},
										{
											label: "Hours",
											value: timeLeft.hours
										},
										{
											label: "Minutes",
											value: timeLeft.minutes
										},
										{
											label: "Seconds",
											value: timeLeft.seconds
										}
									].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col items-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "relative flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-card shadow-soft sm:h-24 sm:w-24 border border-border/40",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-4xl font-extrabold text-foreground sm:text-5xl tabular-nums",
												children: item.value.toString().padStart(2, "0")
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground",
											children: item.label
										})]
									}, item.label))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap justify-center gap-6 text-sm font-medium text-foreground mb-10",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "h-5 w-5 text-orange-500" }), " 🔥 Limited Seats Available"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rocket, { className: "h-5 w-5 text-purple-500" }), " 🚀 Live Interactive Learning"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-5 w-5 text-green-500" }), " 🎓 Certificate Included"]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: onEnrollClick,
									className: "w-full sm:w-auto rounded-full bg-gradient-primary px-10 py-5 text-lg font-bold text-primary-foreground shadow-glow transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl",
									children: "Reserve My Seat Now"
								})
							]
						})
					})
				]
			})
		})
	});
}
function Index() {
	const scrollToRegister = (0, import_react.useCallback)(() => {
		document.getElementById("register")?.scrollIntoView({ behavior: "smooth" });
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "min-h-screen scroll-smooth bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroSection, { onEnrollClick: scrollToRegister }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatisticsSection, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkshopDetails, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhyParentsChooseSection, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LearningOutcomes, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FAQSection, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountdownSection, { onEnrollClick: scrollToRegister }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RegistrationForm, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
//#endregion
export { Index as component };
