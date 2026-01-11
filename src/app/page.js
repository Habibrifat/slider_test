import CardSlider from "./components/CardSlider";

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <CardSlider />
    </main>
  );
}
