import Image from 'next/image';

export const ForAgentsTestimonials = () => {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl text-black">
            Hear From Our Agents
          </h2>
          <p className="mt-4 text-lg text-black">
            Discover what our team members love about working at MARE Virtual Solutions.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg border border-secondary-100 bg-white p-8">
            <div className="flex items-center gap-4">
              <Image 
                alt="Agent photo" 
                className="h-12 w-12 rounded-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMQ5Q5lAEJdVkYGjUJTr6xTqXpAaucgG29VgBNwOcHnQr6EqcnfCp1_-9XL4HpbimYNbKQb105kBcG-QQzd-KtZcQINb1aG5ukxRcTn-poir_qN7XpxtWgkIzvsZdB6yz2HU452OJB5D7uufeyZ_ZV7kSr91SXQOsFV7vdbmmAIqzSYb8Mo4qFQ9NhiLNcDLUsxgRfRRN7nKxmKrfj7I98Qr7NiRGoBCBHhfRFYD3zCBTBzbV5WkLPa7LTYlPP3GIb2uApXU8agH53"
                width={48}
                height={48}
              />
              <div>
                <p className="font-bold text-black">Maria S.</p>
                <p className="text-sm text-secondary-500">Senior Agent</p>
              </div>
            </div>
            <p className="mt-6 text-black">
              &quot;The training was phenomenal. I felt confident and prepared from day one. The support from the team is incredible, and I&apos;m constantly learning and growing.&quot;
            </p>
          </div>
          <div className="rounded-lg border border-secondary-100 bg-white p-8">
            <div className="flex items-center gap-4">
              <Image 
                alt="Agent photo" 
                className="h-12 w-12 rounded-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCF7eVcNkT4oz7GaMXPJMwmivrJkpzJUSeqkv7glQ9w9rq6M1vhrN0eNZL9B57mPmH57RxEuGda-0wRIDNSQvuie6DrA3zRkkS36l21TPkqVvb07zia5vEPns-ePcN_6qNraR1luJOXJX6bgKgfFlnbcCoEAvkDU6JEYnyzGSHYk2epJW-1AjT_IoPy66oVMueo0-ZXw34gPJOJs9DtLsQpIVQgAEFYRw2Fd3ci1Mc5zqNRT0mUODRdcMaJNxCSUF-trmNvGPWzJzii"
                width={48}
                height={48}
              />
              <div>
                <p className="font-bold text-black">John D.</p>
                <p className="text-sm text-secondary-500">Agent</p>
              </div>
            </div>
            <p className="mt-6 text-black">
              &quot;Working with US realtors has been an amazing experience. MARE gave me the opportunity to build a global career from my hometown.&quot;
            </p>
          </div>
          <div className="rounded-lg border border-secondary-100 bg-white p-8">
            <div className="flex items-center gap-4">
              <Image 
                alt="Agent photo" 
                className="h-12 w-12 rounded-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmHoQUUHHFayZRr5f1b64YwyjTm2be6JFphT43P2CzWeDu7Or-s_I5Rvo0axm4G0usWNR8Zu6x9u26YDYXOolzJF8vN6f0qQAg6KPHME9-aY_k3AGs417xVG7BFadehCqUq2BDZ7_CvYRnkhSFWS5dZ22HuBZLWNLZHlwKjp49Ptw-sU38FZqRwDVz-j4-oAHcDNrU1ZdNd5sZHM-Gbki4FudunkT5-X1D2sIUZggMJrwdJ-YJR1_xYiZZnweM0_oHKACmejQAVKDp"
                width={48}
                height={48}
              />
              <div>
                <p className="font-bold text-black">Anita K.</p>
                <p className="text-sm text-secondary-500">Team Lead</p>
              </div>
            </div>
            <p className="mt-6 text-black">
              &quot;The flexibility and work-life balance are fantastic. MARE Virtual Solutions truly cares about its employees&apos; well-being and professional development.&quot;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
