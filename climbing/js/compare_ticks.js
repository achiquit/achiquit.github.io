const form = document.querySelector("#ticksForm");
const csvFileInput = document.querySelector("#ticksInput");
const textArea = document.querySelector("#ticksResult");

const myClimbsPromise = d3.csv("/climbing/data/top-climbs.csv").catch((error) => {
  console.error("Failed to load the site's climbing ticks:", error);
  return null;
});

form?.addEventListener("submit", async function (e) {
  e.preventDefault();

  const file = csvFileInput.files?.[0];
  if (!file) {
    textArea.textContent = "Please select a CSV file.";
    return;
  }

  try {
    const myClimbs = await myClimbsPromise;
    if (!myClimbs) {
      textArea.textContent = "Couldn't load the site's climbing ticks.";
      return;
    }

    const theirClimbs = d3.csvParse(await file.text());
    const sharedClimbs = compClimbs(myClimbs, theirClimbs);
    textArea.replaceChildren();

    if (sharedClimbs.length === 0) {
      textArea.textContent = "No shared climbs found.";
      return;
    }

    sharedClimbs.forEach((climb, index) => {
      if (index > 0) textArea.append(document.createElement("br"));
      const link = document.createElement("a");
      link.href = climb.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = climb.name;
      textArea.append(link);
    });
  } catch (error) {
    console.error("Failed to compare climbing ticks:", error);
    textArea.textContent = "Couldn't read the selected CSV file.";
  }
});

function getClimbDetails(climb) {
  let name = climb["Climb"] ?? climb["Route"] ?? "";
  let url = (climb["MP URL"] || climb["URL"] || "").trim();

  if (name.includes("<")) {
    const climbDocument = new DOMParser().parseFromString(name, "text/html");
    const anchor = climbDocument.querySelector("a[href]");
    if (anchor) {
      name = anchor.textContent.trim();
      url ||= anchor.getAttribute("href");
    } else {
      name = climbDocument.body.textContent.trim();
    }
  }

  if (!url) return null;

  try {
    const parsedUrl = new URL(url);
    if (
      parsedUrl.protocol !== "https:" ||
      !/(^|\.)mountainproject\.com$/i.test(parsedUrl.hostname)
    ) {
      return null;
    }

    const hostname = parsedUrl.hostname.toLowerCase().replace(/^www\./, "");
    const pathname = parsedUrl.pathname.replace(/\/+$/, "");
    return {
      name: name.trim(),
      url: parsedUrl.href,
      key: `${hostname}${pathname}`,
    };
  } catch {
    return null;
  }
}

function compClimbs(myClimbs, theirClimbs) {
  const theirClimbUrls = new Set(
    theirClimbs
      .map(getClimbDetails)
      .filter(Boolean)
      .map((climb) => climb.key),
  );
  const matchedUrls = new Set();

  return myClimbs.flatMap((climb) => {
    const details = getClimbDetails(climb);
    if (
      !details ||
      !details.name ||
      !theirClimbUrls.has(details.key) ||
      matchedUrls.has(details.key)
    ) {
      return [];
    }

    matchedUrls.add(details.key);
    return [{ name: details.name, url: details.url }];
  });
}
