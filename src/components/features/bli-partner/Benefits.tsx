import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/src/components/ui/card";
import { Shield, CheckCircle, Building, Users } from "lucide-react";

// The contractor offer, stated plainly (inspired by how dränering.nu explains
// its model). Only what is true today: STRATEGY.md section 11, item 7.
const benefits = [
  {
    title: "Du ser jobben før du sier ja",
    description:
      "Vi sender deg en beskrivelse av jobben og hvor den er, uten kundens kontaktinformasjon. Sier du ja, får du kontaktinformasjonen og tar kontakt selv.",
    icon: CheckCircle,
  },
  {
    title: "Første henvendelse er gratis",
    description:
      "Du betaler ikke for den første jobben vi sender deg, så du kan se hva slags henvendelser det er før vi snakker om pris.",
    icon: Shield,
  },
  {
    title: "Betal per henvendelse, ikke for synlighet",
    description:
      "Etter det betaler du per henvendelse du takker ja til, til en pris vi avtaler direkte. Det koster ingenting å registrere seg, og du forplikter deg ikke til noe.",
    icon: Building,
  },
  {
    title: "Høyst 3 firma per jobb",
    description:
      "Samme henvendelse går til maks tre firma, så du konkurrerer ikke mot ti andre om hver jobb. Vi tar imot både drenerings- og avløpsjobber.",
    icon: Users,
  },
];

export function PartnerBenefits() {
  return (
    <div className="space-y-6">
      {benefits.map((benefit, i) => (
        <Card key={i}>
          <CardHeader>
            <CardTitle className="flex items-center text-2xl">
              <benefit.icon className="h-6 w-6 mr-3 text-brand-600" />
              {benefit.title}
            </CardTitle>
            <CardDescription className="text-base">
              {benefit.description}
            </CardDescription>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}
