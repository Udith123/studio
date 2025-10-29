
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function DocsPage() {
  const faqItems = [
    {
      question: "What is Skiller?",
      answer: "Skiller is a competitive platform where users can participate in skill-based battles, showcase their talents, and win real rewards. It's a place for creators to get recognized and rewarded for their work."
    },
    {
      question: "How do Battles work?",
      answer: "Battles are contests focused on a specific skill (e.g., logo design, music production). Users pay an entry fee, submit their work before the deadline, and then the community votes on the best submissions. Winners receive a share of the prize pool."
    },
    {
      question: "How is the prize money distributed?",
      answer: "The prize pool for each battle is funded by the entry fees. The distribution (e.g., 60% for 1st place, 25% for 2nd, 15% for 3rd) is clearly stated on each battle's page. Winnings are added directly to your Skiller wallet."
    },
    {
      question: "What is the Wallet page for?",
      answer: "The Wallet page is your financial hub on Skiller. You can deposit funds to pay for entry fees, view your current balance, track your transaction history, and withdraw your winnings."
    },
    {
      question: "How does the evaluation and voting process work?",
      answer: "Once a battle's submission period ends, the voting phase begins. All submissions are displayed for the community to view and vote on. The submission with the most votes at the end of the voting period wins. Some battles may also involve AI scoring or expert judging, which will be specified in the battle details."
    },
    {
      question: "How are results confirmed?",
      answer: "Results are confirmed automatically at the end of the voting period. The votes are tallied, and the winners are declared. The prize pool is then distributed to the winners' wallets. All results are final and transparently displayed on the battle's page."
    },
  ];

  return (
    <div className="container mx-auto px-4 md:px-6 py-12 max-w-4xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight">Documents & FAQ</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Find answers to common questions about how Skiller works.
        </p>
      </div>

      <Accordion type="single" collapsible className="w-full">
        {faqItems.map((item, index) => (
          <AccordionItem key={index} value={`item-${index}`}>
            <AccordionTrigger className="text-lg font-semibold text-left hover:no-underline">{item.question}</AccordionTrigger>
            <AccordionContent className="text-base text-muted-foreground">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
