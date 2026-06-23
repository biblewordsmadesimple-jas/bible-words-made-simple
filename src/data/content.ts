import { images } from './images'

export const dictionaryWords = [
  { id: 1, word: 'Grace', pronunciation: '/ɡrās/', category: 'Salvation', definition: 'Unmerited favor from God — receiving blessings we do not deserve. It is the foundation of salvation.', scripture: 'Ephesians 2:8' },
  { id: 2, word: 'Sanctification', pronunciation: '/ˌsaŋ(k)tɪfɪˈkāSH(ə)n/', category: 'Christian Living', definition: 'The ongoing process by which God makes believers more holy and Christ-like through the work of the Holy Spirit.', scripture: '1 Thessalonians 5:23' },
  { id: 3, word: 'Justification', pronunciation: '/ˌjəstɪfɪˈkāSH(ə)n/', category: 'Salvation', definition: 'The act of God declaring a sinner righteous because of faith in Jesus Christ. It is a legal declaration, not a process.', scripture: 'Romans 5:1' },
  { id: 4, word: 'Redemption', pronunciation: '/rɪˈdempSH(ə)n/', category: 'Salvation', definition: 'Being bought back or set free — Jesus paid the price for our sins through His death on the cross.', scripture: 'Ephesians 1:7' },
  { id: 5, word: 'Atonement', pronunciation: '/əˈtōnmənt/', category: 'Salvation', definition: 'The reconciliation between God and humanity made possible by Jesus sacrificing His life for our sins.', scripture: 'Romans 5:11' },
  { id: 6, word: 'Covenant', pronunciation: '/ˈkəvənənt/', category: 'Bible Terms', definition: 'A sacred agreement or promise between God and His people. The Bible is structured around key covenants.', scripture: 'Genesis 9:13' },
  { id: 7, word: 'Repentance', pronunciation: '/rɪˈpentəns/', category: 'Christian Living', definition: 'A genuine turning away from sin and turning toward God — involving both a change of mind and a change of direction.', scripture: 'Acts 3:19' },
  { id: 8, word: 'Intercession', pronunciation: '/ˌɪntəˈsɛʃ(ə)n/', category: 'Prayer', definition: 'Praying on behalf of others. Jesus intercedes for us, and we are called to intercede for one another.', scripture: 'Romans 8:34' },
  { id: 9, word: 'Sovereignty', pronunciation: '/ˈsɒvrɪnti/', category: "God's Nature", definition: "God's supreme authority and power over all creation. Nothing happens outside of His knowledge or control.", scripture: 'Psalm 115:3' },
]

export const devotionals = [
  { id: 1, title: 'When You Feel Far From God', description: 'A devotional for those moments when God feels distant — and why those moments are not what they seem.', tag: 'Intimacy with God', date: 'June 2025', image: images.devotional1 },
  { id: 2, title: 'The Word That Changes Everything', description: 'Understanding the power of Scripture in our daily lives and how to let it truly transform us from within.', tag: "God's Word", date: 'May 2025', image: images.devotional2 },
  { id: 3, title: 'Rest as a Spiritual Discipline', description: 'Why rest is not laziness — and what the Sabbath teaches us about trusting God with our time.', tag: 'Faith & Trust', date: 'April 2025', image: images.devotional3 },
]

export const resources = [
  { id: 1, title: "Beginner's Bible Study Guide", description: 'A step-by-step guide for those new to reading the Bible. Includes how to read different genres and a 30-day plan.', tag: 'PDF Guide', fileType: 'PDF', image: images.resource1 },
  { id: 2, title: '30-Day Prayer Journal', description: 'A structured prayer journal with daily prompts to help you build a consistent prayer life.', tag: 'Printable', fileType: 'PDF', image: images.resource2 },
  { id: 3, title: 'Books of the Bible Cheat Sheet', description: 'A one-page visual reference for all 66 books of the Bible — perfect to keep in your Bible.', tag: 'Free Download', fileType: 'PDF', image: images.resource3 },
]

export const products = [
  { id: 1, title: "Shine Bright — Children's Devotional", description: 'A beautifully illustrated 30-day devotional for kids ages 4–10, introducing them to core Bible values.', price: '₱299', tag: 'Children', image: images.shop1 },
  { id: 2, title: 'ANCHORED — Teen Devotional', description: 'A 30-day devotional written for teenagers navigating faith, identity, and purpose.', price: '₱399', tag: 'Teens', image: images.shop2 },
  { id: 3, title: 'You Are Still Here — Grief Devotional', description: 'A gentle companion through grief and hopelessness, anchored in Scripture and pastoral warmth.', price: '₱349', tag: 'Healing', image: images.shop3 },
]

export const categories = ['All', 'Salvation', 'Christian Living', 'Prayer', 'Bible Terms', "God's Nature"]
