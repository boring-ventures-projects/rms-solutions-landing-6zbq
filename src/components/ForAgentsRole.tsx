import Image from 'next/image';
import { Check } from 'lucide-react';

export const ForAgentsRole = () => {
  return (
    <section className="bg-black py-16 md:py-24">
      <div className="container mx-auto px-6">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl text-white">
              Your Role as a MARE Agent
            </h2>
            <p className="mt-4 text-lg text-white">
              As a MARE agent, you&apos;ll be the backbone of our realtor partners&apos; success. Your responsibilities are crucial to ensuring smooth and efficient operations.
            </p>
            <ul className="mt-6 space-y-4">
              <li className="flex items-start gap-3">
                <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center">
                  <Check className="h-4 w-4 text-blue-500" />
                </div>
                <span className="text-white">Managing and organizing realtor inboxes and communications.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center">
                  <Check className="h-4 w-4 text-blue-500" />
                </div>
                <span className="text-white">Scheduling meetings, property viewings, and client appointments.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center">
                  <Check className="h-4 w-4 text-blue-500" />
                </div>
                <span className="text-white">Preparing and managing real estate documents and contracts.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center">
                  <Check className="h-4 w-4 text-blue-500" />
                </div>
                <span className="text-white">Providing exceptional customer service to clients.</span>
              </li>
            </ul>
          </div>
          <div className="order-1 md:order-2">
            <Image 
              alt="Agent working at a desk" 
              className="rounded-lg shadow-xl w-full h-80 object-cover" 
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
              width={2070}
              height={1380}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};
