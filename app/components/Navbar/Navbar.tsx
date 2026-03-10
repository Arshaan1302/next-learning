
import Link from "next/link"
import "./Navbar.css"

export default function Navbar() {
  return (
    <nav>
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/reviews">Reviews</Link>
    </nav>
  )
}