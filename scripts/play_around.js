import api_client from "../dist/index.cjs";

const client = new api_client.SocialinsiderApiClient({
  apiKey: "API_KEY_TEST",
});

async function main() {
  const data = await client.v2.getProfileData({
    id: "44596321012",
    profile_type: "facebook_page",
    projectname: "API_test",
    date: {
      start: 1608209422374,
      end: 1639745412436,
      timezone: "Europe/London",
    },
  });

  console.log(data.length);
}

main();
