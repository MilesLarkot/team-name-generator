export async function GET() {
  const adjectives = [
    "Lightning",
    "Thunder",
    "Fire",
    "Ice",
    "Storm",
    "Shadow",
    "Blazing",
    "Golden",
    "Silver",
    "Diamond",
    "Steel",
    "Crimson",
    "Azure",
    "Emerald",
    "Phantom",
    "Mighty",
    "Swift",
    "Fierce",
    "Bold",
    "Elite",
    "Supreme",
    "Ultimate",
    "Legendary",
    "Epic",
    "Cosmic",
    "Wild",
    "Savage",
    "Noble",
    "Royal",
    "Mystic",
  ];

  const nouns = [
    "Warriors",
    "Dragons",
    "Eagles",
    "Hawks",
    "Lions",
    "Tigers",
    "Wolves",
    "Panthers",
    "Falcons",
    "Stallions",
    "Bulls",
    "Bears",
    "Sharks",
    "Cobras",
    "Vipers",
    "Scorpions",
    "Knights",
    "Guardians",
    "Titans",
    "Champions",
    "Legends",
    "Heroes",
    "Hunters",
    "Raiders",
    "Crusaders",
    "Gladiators",
    "Spartans",
    "Vikings",
    "Pirates",
    "Ninjas",
    "Samurai",
    "Rangers",
  ];

  const randomAdjective =
    adjectives[Math.floor(Math.random() * adjectives.length)];
  const randomNoun = nouns[Math.floor(Math.random() * nouns.length)];
  const teamName = `${randomAdjective} ${randomNoun}`;

  return Response.json({
    teamName,
  });
}
