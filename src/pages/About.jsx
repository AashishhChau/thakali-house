import Seo from "../components/Seo";
import { WhatsAppCta } from "../components/WhatsAppButton";

export default function About() {
  return (
    <>
      <Seo
        title="About Us"
        description="Learn the story behind Thakali House, a Nepali food restaurant in Kathmandu rooted in Thakali and Newari home cooking traditions."
        canonicalPath="/about"
      />
      <section className="section py-14">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">Our Story</p>
            <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">A Kitchen Rooted in Home</h1>
            <p className="mt-4 text-ink-soft">
              Thakali House opened in Kathmandu with a simple idea: cook the food we grew up eating, the way our
              families always made it. From the trade routes of Mustang to the busy lanes of the valley, Thakali
              cuisine has always been about balance — a little tangy, a little smoky, always comforting.
            </p>
            <p className="mt-4 text-ink-soft">
              Every plate of dal bhat, every steamed momo, and every skewer of sekuwa is prepared fresh, using
              ingredients sourced from local markets each morning. We wanted a space where a quick lunch feels as
              considered as a celebration dinner.
            </p>
            <p className="mt-4 text-ink-soft">
              Today, Thakali House serves guests from across Kathmandu and travellers passing through — all sharing
              the same table, the same food, and the same warmth.
            </p>
            <div className="mt-6">
              <WhatsAppCta message="Hello, I'd love to know more about Thakali House." />
            </div>
          </div>
          <img
            src="https://t3.ftcdn.net/jpg/07/89/98/62/360_F_789986252_SYZFCMSGuq8aDnfCfGEoE0hgvMWSZ6kz.jpg"
            alt="Chefs preparing traditional Nepali food in the Thakali House kitchen"
            className="h-72 w-full rounded-xl2 object-cover shadow-card sm:h-96"
          />
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          <div className="card p-6 text-center">
            <p className="font-display text-3xl font-semibold text-sindoor">10+</p>
            <p className="mt-1 text-sm text-ink-soft">Years serving Kathmandu</p>
          </div>
          <div className="card p-6 text-center">
            <p className="font-display text-3xl font-semibold text-sindoor">40+</p>
            <p className="mt-1 text-sm text-ink-soft">Dishes on the menu</p>
          </div>
          <div className="card p-6 text-center">
            <p className="font-display text-3xl font-semibold text-sindoor">100%</p>
            <p className="mt-1 text-sm text-ink-soft">Fresh, made-to-order</p>
          </div>
        </div>
      </section>
    </>
  );
}
