import { Link } from "@tanstack/react-router"
import { Image } from "@unpic/react"


export default function Hero() {
	return (
		<section className="bg-gradient-to-b from-primary via-primary/80 to-primary/50 py-24">
			<div className="max-w-6xl mx-auto px-4">
				<div className="grid md:grid-cols-2 gap-15 items-center">
					<div>
						<h1 className="text-5xl md:text-6xl font-bold text-white mb-6 text-balance">
							Професійні облікові послуги для вашого бізнесу
						</h1>
						<p className="text-xl text-white/80 mb-8 leading-relaxed">
							Комплексне бухгалтерське обслуговування, податкове консультування та фінансовий аналіз. Допомагаємо компаніям
							розвиватися з 2010 року.
						</p>
						<div className="flex gap-4 flex-wrap">
							<Link to="/contact">
								<button className="bg-accent text-accent-foreground px-8 py-3 rounded-lg font-semibold hover:bg-accent/90 transition">
									Отримати консультацію
								</button>
							</Link>
							<Link to="/about">
								<button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition">
									Дізнатися більше
								</button>
							</Link>
						</div>
					</div>

					<div className="relative flex items-center justify-center">
						<Image
							src="/graph.png"
							alt="Професійна команда бухгалтерів"
							width={800}
							height={500}
							className="object-cover w-full h-full rounded-4xl shadow-xl"
						/>
					</div>
				</div>
			</div>
		</section>
	)
}
