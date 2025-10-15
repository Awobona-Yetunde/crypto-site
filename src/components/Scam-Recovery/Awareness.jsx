import React from 'react';
import Card from '../Card';
import { Wallet } from 'lucide-react';

const Awareness = () => {
  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 flex items-start gap-4 md:gap-8">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              customized corporate training programs to protect businesses
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl">
              Scammers are constantly evolving their tactics, making it harder
              than ever to spot fraudulent schemes. Our Scam Awareness Training
              equips you with the knowledge and skills to identify and avoid
              crypto scams, protecting your hard-earned assets. Don’t let
              fraudsters outsmart you – let us help you stay one step ahead.
            </p>
            <p className="text-lg text-gray-600 max-w-2xl">
              We secure laptops, smartphones, servers, and IoT devices from
              malware, ransomware, and unauthorized access. Designed for
              scalability and ease of integration, our solutions provide
              seamless protection, enabling your business to operate safely in
              today’s digital landscape.al landscape.
            </p>
          </div>
          <div className="w-0.5 bg-blue-600 h-24 md:h-32 flex-shrink-0 hidden sm:block"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-5">
          <Card
            Icon="Wallet"
            title="What Is Scam Awareness Training?"
            text="Scam Awareness Training is a comprehensive educational program designed to help individuals and businesses recognize and avoid crypto scams. Through interactive sessions, real-life examples, and expert guidance, we teach you how to identify red flags, understand common scam tactics, and take proactive steps to protect your crypto assets. Our training covers a wide range of topics, including phishing scams, fake ICOs, romance scams, and more. Whether you’re a beginner or an experienced investor, our program is tailored to your needs, ensuring you have the tools to stay safe in the ever-changing crypto landscape."
          />
          <Card
            title="Why Scam Awareness Training Is Essential"
            text="The crypto world is full of opportunities, but it’s also rife with risks. Scammers use sophisticated tactics to exploit even the most cautious investors, often leaving victims with little recourse. Without proper knowledge, you could fall victim to phishing attacks, fake ICOs, romance scams, or pump-and-dump schemes. These scams can result in significant financial losses and emotional distress. Our Scam Awareness Training empowers you to recognize these threats and take action before it’s too late. By understanding how scams work, you can protect your assets and invest with confidence."
          />
          <Card
            title="What Our Training Covers"
            text="Our Scam Awareness Training program is designed to provide a deep understanding of crypto scams and how to avoid them. You’ll learn about the most common types of scams, such as phishing, fake ICOs, and romance scams, and how scammers use psychological tactics to manipulate their victims. Through real-life case studies, you’ll see how scams unfold and the mistakes victims make. These examples provide valuable lessons on how to spot red flags and avoid falling into the same traps. We also focus on practical prevention strategies, teaching you how to verify websites, recognize phishing emails, and secure your accounts with two-factor authentication. Our interactive simulations allow you to practice identifying and responding to scam attempts, reinforcing your learning and building confidence. After the training, you’ll have access to ongoing support and resources, including scam prevention guides, checklists, and a dedicated team to answer your questions."
          />
        </div>
      </div>
    </section>
  );
}

export default Awareness;
