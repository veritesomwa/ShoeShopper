import React from "react"

const About = () => {
  return (
    <div className="p-6">
      {/* Hero Section */}
      <div className="hero min-h-[60vh] bg-base-200 rounded-2xl mb-10 shadow-xl">
        <div className="hero-content text-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold">About StepUp Shoes</h1>
            <p className="py-6 text-lg">
              At StepUp, we believe shoes are more than fashion—they’re a
              lifestyle. From streetwear to sport, we’ve got your soles covered.
            </p>
            <button className="btn btn-primary">Shop Now</button>
          </div>
        </div>
      </div>

      {/* Company Story */}
      <div className="grid md:grid-cols-2 gap-10 items-center mb-16">
        <img
          src="https://images.unsplash.com/photo-1600185365483-26ca9f3b6223"
          alt="Our story"
          className="w-full rounded-2xl shadow-lg"
        />
        <div>
          <h2 className="text-3xl font-bold mb-4">Our Journey</h2>
          <p className="text-base-content text-lg">
            Founded in 2018, StepUp Shoes started with a passion for style and
            performance. We’ve grown from a garage startup to a nationwide brand
            trusted by thousands of customers.
          </p>
        </div>
      </div>

      {/* Core Values */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-10">
          What We Stand For
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body text-center">
              <h3 className="text-xl font-semibold">Quality</h3>
              <p>
                Only the finest materials for long-lasting comfort and
                durability.
              </p>
            </div>
          </div>
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body text-center">
              <h3 className="text-xl font-semibold">Style</h3>
              <p>Trendy, timeless, and tailored to express your vibe.</p>
            </div>
          </div>
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body text-center">
              <h3 className="text-xl font-semibold">Sustainability</h3>
              <p>
                We’re committed to ethical practices and eco-friendly packaging.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-4">Want to connect?</h2>
        <p className="mb-6 text-lg">
          Reach out to our support team or visit one of our stores!
        </p>
        <button className="btn btn-outline btn-secondary">Contact Us</button>
      </div>
    </div>
  )
}

export default About
