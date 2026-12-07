import { hello } from "./modules/helloworld.js";
import { blog_req_v1 } from "./modules/blog.js";
import { proj_req_v1 } from "./modules/projects.js";
import { contacts_req_v1 } from "./modules/contact.js";
import {
  admin_auth,
  admin_add_blog_post,
  admin_add_project_post,
  admin_update_contacts,
} from "./modules/admin.js";

export default {
  hello,
  blog_req_v1,
  proj_req_v1,
  contacts_req_v1,
  admin_auth,
  admin_add_blog_post,
  admin_add_project_post,
  admin_update_contacts,
};
