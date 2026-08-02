type tea = {
    name:string,
    price:number,
    ingredients:string[]
}

const adrakChai : tea = {
    name:"adrak chai",
    price:25,
    ingredients:["ginger","Tea Leaves"]
}


/*Structural Typing: A type system where type compatibility and equivalence are determined solely by the shape and structure of the type (its properties and methods), rather than its explicit name, class inheritance, or declaration path.

Duck Typing: An informal, dynamic typing philosophy popularized by dynamically typed languages (like Python or JavaScript). It follows the adage: "If it walks like a duck and quacks like a duck, it's a duck."

Core Difference: Structural typing is evaluated at compile time by the TypeScript type checker, whereas duck typing is evaluated at runtime by the JavaScript engine. */


// example of structural typing
// Two completely independent interfaces with identical structures
interface Point2D {
  x: number;
  y: number;
}

interface Vector2D {
  x: number;
  y: number;
}

function logCoordinates(point: Point2D) {
  console.log(`X: ${point.x}, Y: ${point.y}`);
}

const velocity: Vector2D = { x: 10, y: -5 };

// ✅ VALID: Vector2D is structurally identical to Point2D
logCoordinates(velocity);




// mow we are going to talk about data type splitting
type Item ={name:string,quantity:number}
type address= {street:string,pin:number}

type Order = {
    id:string;
    item:Item[]// this is the datatype splitting or seperation
    address:address
}




// partial types
interface UserProfile {
  id: string;
  username: string;
  email: string;
  avatar: string;
}

// Partial<UserProfile> automatically transforms the interface to:
// {
//   id?: string;
//   username?: string;
//   email?: string;
//   avatar?: string;
// }

// Function allowing partial updates
function updateUser(id: string, updates: Partial<UserProfile>) {
  // updates can be { fullName: "Piyush" } or { avatar: "https://..." }
  console.log(`Updating user ${id} with:`, updates);
}

// ✅ VALID: Passing only a subset of properties
updateUser("user_101", { username: "Piyush_Dev" });






// required types
interface VideoPlayerConfig {
  autoplay?: boolean;
  controls?: boolean;
  muted?: boolean;
  volume?: number;
}

// Required<VideoPlayerConfig> transforms the interface to:
// {
//   autoplay: boolean;
//   controls: boolean;
//   muted: boolean;
//   volume: number;
// }

function renderVideoPlayer(config: VideoPlayerConfig) {
  // Apply defaults to ensure all optional fields are populated
  const finalConfig: Required<VideoPlayerConfig> = {
    autoplay: config.autoplay ?? false,
    controls: config.controls ?? true,
    muted: config.muted ?? true,
    volume: config.volume ?? 80,
  };
  // if you miss any field it will give error, even if the field is optional

  // Now 'finalConfig.volume' is guaranteed to be a number (never undefined)
  console.log("Playing at volume:", finalConfig.volume);
}



// pick in typescript
// Complete Database Model
interface Video {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  duration: number;
  views: number;
  likes: number;
  createdAt: string;
  updatedAt: string;
}

// Create a targeted type for the UI component using Pick
type VideoCardProps = Pick<Video, 'id' | 'title' | 'thumbnailUrl' | 'duration'>;

// VideoCardProps automatically resolves to:
// {
//   id: string;
//   title: string;
//   thumbnailUrl: string;
//   duration: number;
// }

const video:VideoCardProps = {
    // the items you have picked are only required
    id:"1",
    title:"tutorial",
    thumbnailUrl:"sharfkdsafq",
    duration:50
}



// omit in typescript
// Complete User Database Schema
interface User {
  id: string;
  username: string;
  email: string;
  passwordHash: string;
  refreshToken: string;
  createdAt: string;
}

// Omit sensitive authentication keys for public-facing profiles
type PublicUserProfile = Omit<User, 'passwordHash' | 'refreshToken'>;

// PublicUserProfile automatically resolves to:
// {
//   id: string;
//   username: string;
//   email: string;
//   createdAt: string;
// }

const safeUserResponse: PublicUserProfile = {
  id: "usr_101",
  username: "Piyush",
  email: "piyush@example.com",
  createdAt: "2026-08-02",
};