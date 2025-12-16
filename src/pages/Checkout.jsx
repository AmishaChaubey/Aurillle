 const timeline = [
    {
      year: "2023",
      title: "Master Certification",
      description: "Achieved the highest level of professional certification in astrology"
    },
    {
      year: "2022",
      title: "Advanced Specializations",
      description: "Completed advanced courses in numerology and horoscope analysis"
    },
    {
      year: "2021",
      title: "Professional Practice",
      description: "Expanded consultancy services internationally"
    },
    {
      year: "2020",
      title: "Foundation Training",
      description: "Completed foundational certifications in Vedic and Western astrology"
    }
  ];


   <div className="mb-20">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <TrendingUp className="w-4 h-4" />
              Professional Journey
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Certification Timeline
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A journey of continuous learning and professional development
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500"></div>

              <div className="space-y-8">
                {timeline.map((item, index) => (
                  <div key={index} className="relative flex items-start gap-6">
                    {/* Timeline Dot */}
                    <div className="relative z-10 flex-shrink-0">
                      <div className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center border-4 border-purple-500">
                        <span className="text-purple-600 font-bold text-sm">{item.year}</span>
                      </div>
                    </div>

                    {/* Content Card */}
                    <div className="flex-1 bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>