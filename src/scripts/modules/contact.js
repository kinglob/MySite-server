import fs from "fs";

const MYSITE_PATH = "/var/lib/MySite";
const CONTACTS_FOLDER = MYSITE_PATH + "/Contacts";
const CONTACTS_FILE = MYSITE_PATH + "/Contacts/v1.json";

export async function contacts_req_v1(r) {
  if (!fs.existsSync(CONTACTS_FILE)) {
    console.log("Contacts file does not exist!");
    if (!fs.existsSync(CONTACTS_FOLDER)) {
      console.log("Contacts folder does not exist!");
    }
    fs.mkdirSync(CONTACTS_FOLDER);
    fs.writeFileSync(
      CONTACTS_FILE,
      `
		{
			email: "Template@mail.place",
			phonenumber: "+69 420 691 337",
			discord: "smellydiscordnerd"
			matrix": "howdoyouhavetimetomakeamatrix",
		}
		`,
    );
  }

  r.headersOut["Content-Type"] = "application/json; charset=utf-8";

  if (r.method !== "GET") {
    r.headersOut["Allow"] = "GET";
    r.error(
      `Client sent invalid https request content type: ${r.headersOut["Content-Type"]}`,
    );
    r.return(
      405,
      JSON.stringify({
        success: false,
        error: "GET method only.",
      }),
    );
    return;
  }

  const contacts_data = fs.promises.readFile(CONTACTS_FILE);
  const contacts_json = JSON.parse(contacts_data);
  r.return(
    200,
    JSON.stringify({
      success: true,
      data: contacts_json,
    }),
  );
  return;
}
