import Link from "next/link";
import Image from "next/image";

export default function NavBar() {
    return (
        <nav>
            <Link href="/">
                <Image
                    src="/logos/logo_with_name_white.png"
                    alt="Neurion logo"
                    width={160}
                    height={40}
                />
            </Link>
            <div>
                <Link href="/">Home</Link>
                <Link href="/projects">Projects</Link>
                <Link href="/team">Team</Link>
                <Link href="/contact">Contact</Link>
            </div>
        </nav>
    );
}