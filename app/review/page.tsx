"use client";

export default function Reviews() {
  const reviews = [
    {
      name: "Ahmed Raza",
      role: "Startup Founder",
      review:
        "Amazing experience working with this team. The website was fast, modern, and exactly what we wanted.",
    },
    {
      name: "Sarah Khan",
      role: "Business Owner",
      review:
        "Professional communication and high-quality work. Our mobile app was delivered on time with excellent UI.",
    },
    {
      name: "Usman Ali",
      role: "E-Commerce Brand",
      review:
        "Their AI automation system saved us hours of manual work every day. Highly recommended.",
    },
  ];

  return (
    <section className="px-8 py-24 bg-black text-white">
      
      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold">
          Client Reviews
        </h2>

        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          Trusted by startups, businesses, and creators worldwide.
        </p>
      </div>

      {/* Reviews Grid */}
      <div className="grid md:grid-cols-3 gap-6 max-w-7xl mx-auto">

        {reviews.map((item, index) => (
          <div
            key={index}
            className="
              relative
              p-7
              rounded-2xl
              border border-gray-800
              bg-gradient-to-b from-gray-900 to-gray-950
              hover:border-blue-500/40
              hover:-translate-y-2
              transition-all duration-300
            "
          >

            {/* Stars */}
            <div className="flex gap-1 text-yellow-400 text-lg mb-4">
              ⭐ ⭐ ⭐ ⭐ ⭐
            </div>

            {/* Review */}
            <p className="text-gray-300 leading-relaxed">
              “{item.review}”
            </p>

            {/* User */}
            <div className="flex items-center gap-4 mt-6">

              {/* Avatar */}
              <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center font-bold">
                {item.name.charAt(0)}
              </div>

              <div>
                <h4 className="font-semibold">
                  {item.name}
                </h4>

                <p className="text-sm text-gray-400">
                  {item.role}
                </p>
              </div>

            </div>

          </div>
        ))}

      </div>
    </section>
  );
}