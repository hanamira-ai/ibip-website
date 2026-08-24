import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { leadership } from "@/data/leadershipData";

function LeadershipDetailPage() {
  const { slug } = useParams();

  const leader = leadership.find((item) => item.slug === slug);

  // Leader tidak ditemukan
  if (!leader) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold">Leader Not Found</h1>

          <p className="mt-4 text-muted-foreground">
            The requested leadership profile does not exist.
          </p>

          <Link
            to="/about"
            className="mt-8 inline-flex rounded-lg border border-border px-5 py-3 hover:bg-muted transition"
          >
            Back to About Us
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-background">
      <section className="section-spacing">
        <div className="container-custom max-w-6xl">

          {/* Back */}
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to About Us
          </Link>

          {/* Hero */}
          <div className="mt-10 grid gap-12 lg:grid-cols-5">

            {/* Photo */}
            <div className="lg:col-span-2">

  <div className="relative">

    {/* Green Accent */}
    <div
  className="
    absolute
    -top-10
    -right-8
    h-40
    w-40
    rounded-full
    bg-primary/15
    blur-3xl
    animate-float-slow
  "
/>

    {/* Photo Card */}
    <div
      className="
        relative
        overflow-hidden
        rounded-[32px]
        border
        border-primary/10
        bg-muted
        shadow-[0_25px_70px_rgba(0,120,70,0.16)]
      "
    >

      {leader.image ? (
        <img
          src={leader.image}
          alt={leader.name}
          className="
            w-full
            object-cover
            transition-transform
            duration-700
            hover:scale-[1.02]
          "
        />
      ) : (
        <div className="flex aspect-[4/5] items-center justify-center bg-primary/10">
          <span className="text-6xl font-bold text-primary">
            {leader.name
              .split(" ")
              .map((word) => word[0])
              .join("")
              .slice(0, 2)}
          </span>
        </div>
      )}

    </div>

  </div>

</div>

            {/* Content */}
            <div className="lg:col-span-3 flex flex-col justify-center">

              <span className="uppercase tracking-[0.25em] text-xs font-semibold text-primary">
                Executive Leadership
              </span>

              <h1 className="mt-5 text-4xl lg:text-5xl font-bold leading-tight">
  {leader.name}
</h1>

<div
  className="mt-5 h-1 w-24 rounded-full"
  style={{
    background:
      "linear-gradient(90deg, #B58E3B 0%, #D8BE72 50%, #B58E3B 100%)",
  }}
/>

<p className="mt-5 text-2xl font-medium text-accent">
  {leader.title}
</p>

              <p className="mt-8 text-lg leading-8 text-muted-foreground">
                {leader.bio}
              </p>

              {leader.highlights?.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {leader.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              )}

            </div>

          </div>

          {/* Biography */}
          <section className="mt-20 border-t border-border pt-16">

            <h2 className="text-3xl font-bold">
              Biography
            </h2>

            <p className="mt-8 max-w-4xl text-lg leading-9 text-muted-foreground">
              {leader.bio}
            </p>

          </section>
          {/* Education */}
{leader.education?.length > 0 && (
  <section className="mt-20 border-t border-border pt-16">

    <h2 className="text-3xl font-bold">
      Education
    </h2>

    <div className="mt-10 space-y-8">

      {leader.education.map((item, index) => (
        <div key={index}>

          <h3 className="text-xl font-semibold">
            {item.institution}
          </h3>

          <p className="mt-2 text-muted-foreground">
            {item.degree}
            {item.faculty && ` • ${item.faculty}`}
          </p>

          {item.graduationYear && (
            <p className="mt-1 text-sm text-muted-foreground">
              Graduated {item.graduationYear}
            </p>
          )}

        </div>
      ))}

    </div>

  </section>
)}
{/* Professional Experience */}
{leader.experience?.length > 0 && (
  <section className="mt-20 border-t border-border pt-16">

    <h2 className="text-3xl font-bold">
      Professional Experience
    </h2>

    <div className="mt-10 space-y-8">

      {leader.experience.map((item, index) => (
  <div
    key={index}
    className="border-l-2 border-primary/20 pl-6"
  >
    <p className="text-sm font-medium uppercase tracking-wide text-primary">
      {item.period}
    </p>

    <h3 className="mt-2 text-xl font-semibold">
      {item.position}
    </h3>

    <p className="mt-1 text-base font-medium text-foreground">
      {item.organization}
    </p>

    {item.description && (
      <p className="mt-3 leading-7 text-muted-foreground">
        {item.description}
      </p>
    )}
  </div>
))}

    </div>

  </section>
)}
{/* Areas of Expertise */}
{leader.areasOfExpertise?.length > 0 && (
  <section className="mt-20 border-t border-border pt-16">

    <h2 className="text-3xl font-bold">
      Areas of Expertise
    </h2>

    <div className="mt-8 flex flex-wrap gap-3">

      {leader.areasOfExpertise.map((item) => (
        <span
          key={item}
          className="rounded-full bg-primary/10 px-5 py-2 text-sm font-medium text-primary"
        >
          {item}
        </span>
      ))}

    </div>

  </section>
)}
{leader.vision && (
  <section className="mt-20 border-t border-border pt-16">

    <h2 className="text-3xl font-bold">
      Leadership Vision
    </h2>

    <blockquote className="mt-8 rounded-3xl border border-primary/20 bg-primary/5 p-8">

      <p className="text-lg leading-9 text-foreground italic">
        "{leader.vision}"
      </p>

    </blockquote>

  </section>
)}
<div className="mt-20 border-t border-border pt-10">

  <Link
    to="/about"
    className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-medium transition hover:bg-muted"
  >
    <ArrowLeft className="h-4 w-4" />
    Back to About Us
  </Link>

</div>

        </div>
      </section>
    </main>
  );
}

export default LeadershipDetailPage;