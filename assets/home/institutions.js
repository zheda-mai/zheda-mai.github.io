// Author institutions from paper affiliation blocks, with local official website icons.
// Unverified affiliations are intentionally absent. See institution-sources.json.
const institutions = {
  "osu": {
    "name": "The Ohio State University",
    "short": "OSU",
    "url": "https://www.osu.edu/",
    "logo": "osu.ico"
  },
  "amazon": {
    "name": "Amazon",
    "short": "Amazon",
    "url": "https://www.amazon.science/",
    "logo": "amazon.png"
  },
  "msu": {
    "name": "Michigan State University",
    "short": "MSU",
    "url": "https://msu.edu/",
    "logo": "msu.png"
  },
  "stanford": {
    "name": "Stanford University",
    "short": "Stanford",
    "url": "https://www.stanford.edu/",
    "logo": "stanford.ico"
  },
  "bu": {
    "name": "Boston University",
    "short": "BU",
    "url": "https://www.bu.edu/",
    "logo": "bu.png"
  },
  "usc": {
    "name": "University of Southern California",
    "short": "USC",
    "url": "https://www.usc.edu/",
    "logo": "usc.png"
  },
  "emory": {
    "name": "Emory University",
    "short": "Emory",
    "url": "https://www.emory.edu/",
    "logo": "emory.svg"
  },
  "florida": {
    "name": "University of Florida",
    "short": "UF",
    "url": "https://www.ufl.edu/",
    "logo": "florida.png"
  },
  "uab": {
    "name": "University of Alabama at Birmingham",
    "short": "UAB",
    "url": "https://www.uab.edu/",
    "logo": "uab.png"
  },
  "ntu": {
    "name": "National Taiwan University",
    "short": "NTU",
    "url": "https://www.ntu.edu.tw/",
    "logo": "ntu.png"
  },
  "google": {
    "name": "Google Research",
    "short": "Google",
    "url": "https://research.google/",
    "logo": "google.png"
  },
  "chicago": {
    "name": "University of Chicago",
    "short": "UChicago",
    "url": "https://www.uchicago.edu/",
    "logo": "chicago.ico"
  },
  "ucsb": {
    "name": "University of California, Santa Barbara",
    "short": "UCSB",
    "url": "https://www.ucsb.edu/",
    "logo": "ucsb.png"
  },
  "adobe": {
    "name": "Adobe Research",
    "short": "Adobe",
    "url": "https://research.adobe.com/",
    "logo": "adobe.ico"
  },
  "wisconsin": {
    "name": "University of Wisconsin–Madison",
    "short": "UW",
    "url": "https://www.wisc.edu/",
    "logo": "wisconsin.ico"
  },
  "rpi": {
    "name": "Rensselaer Polytechnic Institute",
    "short": "RPI",
    "url": "https://www.rpi.edu/",
    "logo": "rpi.png"
  },
  "eaigle": {
    "name": "EAIGLE Inc.",
    "short": "EAIGLE",
    "url": "https://eaigle.com/",
    "logo": "eaigle.png"
  },
  "cornell": {
    "name": "Cornell University",
    "short": "Cornell",
    "url": "https://www.cornell.edu/",
    "logo": "cornell.png"
  },
  "tamu": {
    "name": "Texas A&M University",
    "short": "TAMU",
    "url": "https://www.tamu.edu/",
    "logo": "tamu.png"
  },
  "bosch": {
    "name": "Bosch Research",
    "short": "Bosch",
    "url": "https://www.bosch.com/research/",
    "logo": "bosch.png"
  },
  "tulane": {
    "name": "Tulane University",
    "short": "Tulane",
    "url": "https://tulane.edu/",
    "logo": "tulane.ico"
  },
  "northeastern": {
    "name": "Northeastern University",
    "short": "NU",
    "url": "https://www.northeastern.edu/",
    "logo": "northeastern.png"
  },
  "umkc": {
    "name": "University of Missouri–Kansas City",
    "short": "UMKC",
    "url": "https://www.umkc.edu/",
    "logo": "umkc.ico"
  },
  "jhu": {
    "name": "Johns Hopkins University",
    "short": "JHU",
    "url": "https://www.jhu.edu/",
    "logo": "jhu.png"
  },
  "cmu": {
    "name": "Carnegie Mellon University",
    "short": "CMU",
    "url": "https://www.cmu.edu/",
    "logo": "cmu.ico"
  },
  "ornl": {
    "name": "Oak Ridge National Laboratory",
    "short": "ORNL",
    "url": "https://www.ornl.gov/",
    "logo": "ornl.png"
  },
  "harvard": {
    "name": "Harvard University",
    "short": "Harvard",
    "url": "https://www.harvard.edu/",
    "logo": "harvard.png"
  },
  "mbzuai": {
    "name": "Mohamed bin Zayed University of Artificial Intelligence",
    "short": "MBZUAI",
    "url": "https://mbzuai.ac.ae/",
    "logo": "mbzuai.svg"
  },
  "meta": {
    "name": "Meta AI",
    "short": "Meta",
    "url": "https://ai.meta.com/",
    "logo": "meta.webp"
  },
  "nus": {
    "name": "National University of Singapore",
    "short": "NUS",
    "url": "https://nus.edu.sg/",
    "logo": "nus.png"
  },
  "mississippi": {
    "name": "University of Mississippi",
    "short": "Ole Miss",
    "url": "https://olemiss.edu/"
  },
  "uci": {
    "name": "University of California, Irvine",
    "short": "UCI",
    "url": "https://www.uci.edu/"
  },
  "unc": {
    "name": "University of North Carolina at Chapel Hill",
    "short": "UNC",
    "url": "https://www.unc.edu/",
    "logo": "unc.png"
  },
  "pitt": {
    "name": "University of Pittsburgh",
    "short": "Pitt",
    "url": "https://www.pitt.edu/",
    "logo": "pitt.ico"
  },
  "uva": {
    "name": "University of Virginia",
    "short": "UVA",
    "url": "https://www.virginia.edu/",
    "logo": "uva.ico"
  },
  "asu": {
    "name": "Arizona State University",
    "short": "ASU",
    "url": "https://www.asu.edu/",
    "logo": "asu.ico"
  },
  "pnw": {
    "name": "Purdue University Northwest",
    "short": "PNW",
    "url": "https://www.pnw.edu/",
    "logo": "pnw.jpg"
  },
  "smithsonian": {
    "name": "Smithsonian Institution",
    "short": "SI",
    "url": "https://www.si.edu/",
    "logo": "smithsonian.ico"
  },
  "princeton": {
    "name": "Princeton University",
    "short": "Princeton",
    "url": "https://www.princeton.edu/",
    "logo": "princeton.ico"
  },
  "duke": {
    "name": "Duke University",
    "short": "Duke",
    "url": "https://www.duke.edu/",
    "logo": "duke.png"
  },
  "tsukuba": {
    "name": "University of Tsukuba",
    "short": "Tsukuba",
    "url": "https://www.tsukuba.ac.jp/",
    "logo": "tsukuba.ico"
  },
  "vt": {
    "name": "Virginia Tech",
    "short": "VT",
    "url": "https://www.vt.edu/",
    "logo": "vt.png"
  },
  "imperial": {
    "name": "Imperial College London",
    "short": "Imperial",
    "url": "https://www.imperial.ac.uk/",
    "logo": "imperial.ico"
  },
  "clemson": {
    "name": "Clemson University",
    "short": "Clemson",
    "url": "https://www.clemson.edu/",
    "logo": "clemson.png"
  },
  "utoronto": {
    "name": "University of Toronto",
    "short": "U of T",
    "url": "https://www.utoronto.ca/",
    "logo": "utoronto.ico"
  },
  "lg": {
    "name": "LG AI Research",
    "short": "LG",
    "url": "https://www.lgresearch.ai/",
    "logo": "lg.ico"
  },
  "lgsciencepark": {
    "name": "LG Sciencepark",
    "short": "LG",
    "url": "https://www.lgsciencepark.com/",
    "logo": "lg.ico"
  },
  "optimy": {
    "name": "Optimy AI",
    "short": "Optimy",
    "url": "https://optimy.ai/",
    "logo": "optimy.png"
  },
  "bologna": {
    "name": "University of Bologna",
    "short": "Bologna",
    "url": "https://www.unibo.it/",
    "logo": "bologna.ico"
  },
  "continualai": {
    "name": "ContinualAI Research",
    "short": "CAI",
    "url": "https://www.continualai.org/",
    "logo": "continualai.webp"
  },
  "elementai": {
    "name": "Element AI",
    "short": "Element AI",
    "url": ""
  },
  "mila": {
    "name": "Mila",
    "short": "Mila",
    "url": "https://mila.quebec/",
    "logo": "mila.png"
  },
  "bytedance": {
    "name": "ByteDance AI Labs",
    "short": "ByteDance",
    "url": "https://www.bytedance.com/",
    "logo": "bytedance.png"
  },
  "bristol": {
    "name": "University of Bristol",
    "short": "Bristol",
    "url": "https://www.bristol.ac.uk/",
    "logo": "bristol.png"
  },
  "tokyotech": {
    "name": "Tokyo Institute of Technology",
    "short": "Tokyo Tech",
    "url": ""
  },
  "aist": {
    "name": "AIST RWBC-OIL",
    "short": "AIST",
    "url": "https://www.aist.go.jp/",
    "logo": "aist.png"
  },
  "cas": {
    "name": "Chinese Academy of Sciences",
    "short": "CAS",
    "url": "https://www.cas.cn/",
    "logo": "cas.png"
  },
  "hamburg": {
    "name": "University of Hamburg",
    "short": "Hamburg",
    "url": "https://www.uni-hamburg.de/",
    "logo": "hamburg.ico"
  },
  "cambridge": {
    "name": "University of Cambridge",
    "short": "Cambridge",
    "url": "https://www.cam.ac.uk/",
    "logo": "cambridge.ico"
  }
};

const paperInstitutions = {
  "scene-transfer": [
    "osu",
    "amazon",
    "msu",
    "stanford",
    "bu"
  ],
  "reflexmem": [
    "usc",
    "emory",
    "stanford",
    "florida",
    "uab",
    "bu",
    "ntu",
    "osu"
  ],
  "agentic-robotics": [
    "google",
    "emory",
    "usc",
    "florida",
    "chicago",
    "ucsb",
    "osu",
    "uab",
    "bu"
  ],
  "world-action": [
    "osu"
  ],
  "driving": [
    "bu",
    "stanford",
    "osu",
    "cornell"
  ],
  "camera-trap": [
    "osu",
    "bu"
  ],
  "stitching": [
    "osu",
    "amazon",
    "bu"
  ],
  "ava-bench": [
    "osu",
    "bu",
    "adobe"
  ],
  "unlearning": [
    "osu",
    "msu",
    "tamu",
    "bu"
  ],
  "mllm4ts": [
    "osu",
    "bosch"
  ],
  "prompt-survey": [
    "uab",
    "tulane",
    "northeastern",
    "umkc",
    "jhu",
    "osu",
    "cmu",
    "ornl",
    "harvard",
    "mbzuai",
    "meta"
  ],
  "interaction": [
    "osu",
    "nus",
    "bu",
    "mississippi"
  ],
  "industrynav": [
    "msu",
    "uci",
    "osu",
    "unc",
    "ucsb",
    "pitt",
    "uva",
    "asu",
    "pnw"
  ],
  "semi-supervised": [
    "osu"
  ],
  "bioclip": [
    "osu",
    "smithsonian",
    "unc",
    "uci",
    "princeton",
    "duke"
  ],
  "peft": [
    "osu",
    "google"
  ],
  "prompt-cam": [
    "osu",
    "tsukuba",
    "vt",
    "princeton",
    "rpi"
  ],
  "finer-cam": [
    "osu"
  ],
  "cache": [
    "osu",
    "imperial"
  ],
  "video": [
    "usc",
    "bosch",
    "osu",
    "clemson"
  ],
  "compbench": [
    "osu"
  ],
  "calibrated": [
    "osu",
    "wisconsin",
    "rpi"
  ],
  "holistic": [
    "osu",
    "wisconsin",
    "rpi"
  ],
  "vqt": [
    "osu"
  ],
  "transcam": [
    "utoronto",
    "optimy",
    "lg"
  ],
  "sam": [
    "osu",
    "eaigle"
  ],
  "online-survey": [
    "utoronto",
    "lg"
  ],
  "clvision": [
    "bologna",
    "continualai",
    "elementai",
    "mila",
    "bytedance",
    "bristol",
    "tokyotech",
    "aist",
    "cas",
    "utoronto",
    "hamburg",
    "cambridge",
    "google"
  ],
  "shapley": [
    "utoronto",
    "lg"
  ],
  "scr": [
    "utoronto",
    "lg"
  ],
  "replay": [
    "utoronto",
    "lgsciencepark"
  ],
  "agentic-context": [
    "usc",
    "florida",
    "emory",
    "adobe",
    "osu",
    "ntu"
  ]
};
