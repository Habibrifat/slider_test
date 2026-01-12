import CardSlider from "./components/CardSlider";
import EventSlider from "./components/EventSlider";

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
      {/* <CardSlider /> */}
      <EventSlider />
    </main>
  );
}
