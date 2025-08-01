export default function handler(req, res) {
  const { id } = req.query;

  if (parseInt(id as string) >= 500) {
    return res.status(404).json({ error: "Not found" });
  }

  res.status(200).json({
    name: `Web3 Conference Badge #${id}`,
    description: "This NFT certifies attendance at the Web3 Conference 2025.",
    image: "https://i.ibb.co/kgML14R1/image.png",
    attributes: [
      { trait_type: "Event", value: "Web3 Conference 2025" },
      { trait_type: "Type", value: "Attendance Badge" },
      { trait_type: "Token ID", value: parseInt(id as string) }
    ]
  });
}
