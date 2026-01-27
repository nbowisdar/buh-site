export default function Services() {
  const services = [
    {
      title: 'Ведення бухгалтерії',
      description: 'Повне ведення бухгалтерського обліку з ведення первинних документів до річної звітності.',
      icon: '📊'
    },
    {
      title: 'Податкове консультування',
      description: 'Професійні консультації з питань оподаткування та оптимізації податкових навантажень.',
      icon: '💼'
    },
    {
      title: 'Фінансовий аналіз',
      description: 'Деталізований аналіз фінансового стану вашої компанії з рекомендаціями для розвитку.',
      icon: '📈'
    },
    {
      title: 'Реєстрація компанії',
      description: 'Послуги реєстрації та ліквідації юридичних осіб, всі документи готуються фахівцями.',
      icon: '📋'
    },
    {
      title: 'Паролі та звіти',
      description: 'Підготовка всіх необхідних звітів та декларацій до органів державної влади.',
      icon: '📑'
    },
    {
      title: 'Аудит та контроль',
      description: 'Внутрішній аудит та контроль якості бухгалтерського обліку вашої організації.',
      icon: '✓'
    }
  ]

  return (
		<section className="py-24 bg-background">
			<div className="max-w-6xl mx-auto px-4">
				<h2 className="text-4xl font-bold text-primary mb-16 text-center">Наші послуги</h2>

				<div className="grid md:grid-cols-3 gap-8">
					{services.map((service, i) => (
						<div
							key={i}
							className="bg-white border-0 rounded-xl p-8 transition 
             shadow-[0_4px_20px_rgba(59,130,246,0.35)] 
             hover:shadow-[0_6px_30px_rgba(59,130,246,0.5)]"
						>
							<div className="text-5xl mb-4 text-accent">{service.icon}</div>
							<h3 className="text-xl font-semibold text-primary mb-3">{service.title}</h3>
							<p className="text-foreground/70 leading-relaxed">{service.description}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	)
}
