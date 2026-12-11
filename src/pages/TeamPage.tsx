import {Link} from 'react-router-dom';
import {ArrowRight, Instagram} from 'lucide-react';
import {LuxuryCarousel} from '../components/LuxuryCarousel';
import {PageMeta} from '../components/PageMeta';
import {TEAM_MEMBERS} from '../data/salonData';

export function TeamPage() {
  return (
    <div className="py-14 lg:py-20 bg-[#F8F5F0]">
      <PageMeta
        title="Meet Our Beauty Experts"
        description="Meet Claire Vanderbilt, Margot Ellison, and Elena Solis—the senior color, haircutting, extension, and skincare directors at Élora Beauty Lounge."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl pb-10 border-b border-[#E8DDD0]">
          <p className="text-xs uppercase tracking-[0.22em] text-[#B69A70] mb-3">
            The Artists Behind Élora
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#29221F]">
            Meet Our Beauty Experts
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#29221F]/80 leading-relaxed">
            Our intimate Beverly Hills team brings together decades of editorial color direction,
            architectural cutting, invisible extensions, and holistic facial aesthetics.
          </p>
        </div>

        {/* Interactive Team Spotlight Carousel */}
        <section className="mt-10 -mx-3">
          <LuxuryCarousel
            items={TEAM_MEMBERS}
            keyExtractor={(member) => member.id}
            desktopColumns={1}
            tabletColumns={1}
            ariaLabel="Team member spotlight carousel"
            renderItem={(member) => (
              <article className="bg-[#FFFFFF] border border-[#E8DDD0] grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-5 aspect-[3/4] lg:aspect-auto min-h-[380px] overflow-hidden bg-[#E8DDD0]">
                  <img
                    src={member.image}
                    alt={`${member.name}, ${member.title}`}
                    referrerPolicy="no-referrer"
                    style={{objectPosition: member.imagePosition}}
                    className="w-full h-full object-cover scale-125"
                  />
                </div>

                <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-[#B69A70]">
                      {member.title} · {member.experience}
                    </p>
                    <h2 className="font-serif text-3xl sm:text-4xl text-[#29221F]">
                      {member.name}
                    </h2>
                    <p className="text-sm text-[#29221F]/65">
                      Specialties: {member.specialties.join(' · ')}
                    </p>
                    <p className="text-base text-[#29221F]/80 leading-relaxed pt-2">{member.bio}</p>
                    <blockquote className="pt-3 border-t border-[#F8F5F0] font-serif text-xl italic text-[#29221F]/90">
                      “{member.philosophy}”
                    </blockquote>
                  </div>

                  <div className="pt-6 border-t border-[#E8DDD0] flex flex-wrap items-center justify-between gap-4">
                    <Link
                      to={`/book?stylist=${member.id}&service=${member.featuredServiceId}`}
                      className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#29221F] text-[#FFFFFF] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#B69A70] transition-colors"
                    >
                      <span>Book with {member.name.split(' ')[0]}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <a
                      href={member.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs text-[#29221F]/75 hover:text-[#B69A70] transition-colors"
                    >
                      <Instagram className="w-4 h-4" />
                      <span>{member.instagramHandle}</span>
                    </a>
                  </div>
                </div>
              </article>
            )}
          />
        </section>

        {/* Full Specialist Directory Below */}
        <section className="mt-16 pt-12 border-t border-[#E8DDD0]">
          <h2 className="font-serif text-3xl text-[#29221F] mb-8">Specialist Directory</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="bg-[#FFFFFF] border border-[#E8DDD0] p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-2.5">
                  <p className="text-xs text-[#B69A70]">{member.title}</p>
                  <h3 className="font-serif text-2xl text-[#29221F]">{member.name}</h3>
                  <p className="text-xs text-[#29221F]/65">{member.experience}</p>
                  <p className="text-sm text-[#29221F]/80 leading-relaxed pt-1">
                    {member.specialties.join(' · ')}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#F8F5F0] flex items-center justify-between">
                  <Link
                    to={`/book?stylist=${member.id}&service=${member.featuredServiceId}`}
                    className="text-xs uppercase tracking-wider font-medium text-[#29221F] hover:text-[#B69A70] inline-flex items-center gap-1.5"
                  >
                    <span>Book with {member.name.split(' ')[0]}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href={member.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#29221F]/65 hover:text-[#29221F]"
                  >
                    {member.instagramHandle}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
