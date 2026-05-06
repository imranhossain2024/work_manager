async function takeTime() {
  await new Promise((resolve) => {
    setTimeout(resolve, 5000);
  });
}

const AboutPage = async () => {
  await takeTime();

  return <div>This is about Page</div>;
};

export default AboutPage;
