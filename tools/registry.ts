/**
 * Single source of truth for every Packetory tool (SHELL-04).
 *
 * The landing-page grid, site navigation, and sitemap MUST derive their tool
 * lists by importing and iterating/filtering this array — never by
 * hardcoding a tool name or slug inline. Adding a new tool means adding one
 * entry here; no other shared file should require an edit.
 *
 * Shape locked verbatim from project-brief.md §8.1.
 */
export type ToolDefinition = {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  category: "network" | "dns" | "web" | "encode" | "generate";
  keywords: string[];
  icon: string;
  status: "active" | "beta" | "planned";
  clientOnly: boolean;
  featured: boolean;
};

export const tools: ToolDefinition[] = [
  {
    slug: "uuid",
    name: "UUID Generator",
    shortName: "UUID",
    description:
      "Generate UUID v4 and v7 identifiers instantly, single or in batch, with uppercase/lowercase and hyphen formatting plus plain text, CSV, or JSON export.",
    category: "generate",
    keywords: ["uuid", "guid", "v4", "v7", "identifier"],
    icon: "Fingerprint",
    status: "active",
    clientOnly: true,
    featured: true,
  },
  {
    slug: "subnet",
    name: "IP Subnet Calculator",
    shortName: "Subnet",
    description:
      "Break down IPv4 and IPv6 CIDR blocks into network/broadcast addresses, usable host ranges, masks, and reverse DNS zones — auto-detected from your input.",
    category: "network",
    keywords: ["subnet", "cidr", "ipv4", "ipv6", "netmask"],
    icon: "Network",
    status: "active",
    clientOnly: true,
    featured: true,
  },
  {
    slug: "dns",
    name: "DNS Lookup",
    shortName: "DNS",
    description:
      "Resolve A, AAAA, MX, TXT, NS, and CNAME records over DNS-over-HTTPS with a primary and fallback resolver, showing TTL and lookup duration.",
    category: "dns",
    keywords: ["dns", "doh", "records", "mx", "txt"],
    icon: "Globe",
    status: "active",
    clientOnly: true,
    featured: false,
  },
  {
    slug: "mac",
    name: "MAC Address Inspector",
    shortName: "MAC",
    description:
      "Normalize MAC addresses as you type, look up the vendor/OUI, and detect locally/universally administered, unicast/multicast, and randomized addressing.",
    category: "network",
    keywords: ["mac", "oui", "vendor", "ethernet"],
    icon: "Cpu",
    status: "active",
    clientOnly: false,
    featured: false,
  },
  {
    slug: "hash",
    name: "Hash Generator",
    shortName: "Hash",
    description:
      "Compute MD5, SHA-1, SHA-2, SHA-3, RIPEMD-160 and CRC32 digests of any text as you type, copy them as hex or Base64, and verify a checksum — all in your browser.",
    category: "encode",
    keywords: ["hash", "sha256", "md5", "sha1", "checksum", "crc32", "sha3"],
    icon: "Hash",
    status: "active",
    clientOnly: true,
    featured: false,
  },
  {
    slug: "config",
    name: "Config Syntax Highlighter",
    shortName: "Config",
    description:
      "Highlight Cisco network configurations locally, then copy rich formatting for email and documents or copy the original plain text.",
    category: "network",
    keywords: ["config", "cisco", "ios", "ios-xe", "ios-xr", "syntax"],
    icon: "FileTerminal",
    status: "active",
    clientOnly: true,
    featured: false,
  },
  {
    slug: "password",
    name: "Password Generator",
    shortName: "Password",
    description:
      "Generate strong random passwords or memorable EFF passphrases, with a strength meter and crack-time estimate, all in your browser.",
    category: "generate",
    keywords: ["password", "passphrase", "generator", "diceware", "eff", "random"],
    icon: "KeyRound",
    status: "active",
    clientOnly: true,
    featured: false,
  },
  {
    slug: "diff",
    name: "Text Diff",
    shortName: "Diff",
    description:
      "Compare two snippets of text or configuration and see added, removed, and modified lines in your browser.",
    category: "web",
    keywords: ["diff", "compare", "text", "config", "changes"],
    icon: "FileDiff",
    status: "active",
    clientOnly: true,
    featured: false,
  },
  {
    slug: "textfsm",
    name: "TextFSM Parser",
    shortName: "TextFSM",
    description: "Parse network CLI output into structured rows with editable TextFSM templates. Browse the NTC catalog and copy results as JSON in your browser.",
    category: "network",
    keywords: ["textfsm", "parser", "ntc templates", "network automation", "cli output", "json"],
    icon: "ListTree",
    status: "active",
    clientOnly: true,
    featured: false,
  },
  {
    slug: "bgp",
    name: "BGP Looking Glass",
    shortName: "BGP",
    description: "Find origin ASNs and AS paths for public IP addresses and prefixes observed by RIPE RIS.",
    category: "network",
    keywords: ["bgp", "asn", "routing", "looking glass", "ripe"],
    icon: "Route",
    status: "active",
    clientOnly: true,
    featured: false,
  },
];

/**
 * Returns all tools sorted by `featured` (desc) then `name` (case-insensitive,
 * locale-aware ascending). Deterministic even when two entries share the same
 * `featured` value — ties break alphabetically by name.
 */
export function getSortedTools(): ToolDefinition[] {
  return [...tools].sort((a, b) => {
    if (a.featured !== b.featured) {
      return a.featured ? -1 : 1;
    }
    return a.name.toLowerCase().localeCompare(b.name.toLowerCase());
  });
}

/** Returns the tool with the given slug, or undefined if none matches. */
export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return tools.find((tool) => tool.slug === slug);
}
