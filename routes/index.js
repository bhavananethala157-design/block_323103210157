<!DOCTYPE html>
<html>
<head>
    <title>Document Verification DApp</title>
    <script src="https://cdn.jsdelivr.net/npm/web3/dist/web3.min.js"></script>
</head>

<body>

<h2>Document Verification</h2>

<input type="text" id="hash" placeholder="Enter document hash">
<br><br>

<button onclick="store()">Store Document</button>
<button onclick="verify()">Verify Document</button>

<script>
let web3;
let contract;

// 🔹 PASTE YOUR DETAILS HERE
const contractAddress = "PASTE_YOUR_CONTRACT_ADDRESS";
const contractABI = PASTE_YOUR_ABI;

// 🔹 Connect MetaMask
async function connect() {
    if (window.ethereum) {
        web3 = new Web3(window.ethereum);
        await window.ethereum.request({ method: 'eth_requestAccounts' });

        contract = new web3.eth.Contract(contractABI, contractAddress);

        console.log("Connected to blockchain");
    } else {
        alert("Please install MetaMask");
    }
}

connect();

// 🔹 Store Document
async function store() {
    const hash = document.getElementById("hash").value;
    const accounts = await web3.eth.getAccounts();

    await contract.methods.addDocument(hash).send({
        from: accounts[0]
    });

    alert("✅ Stored Successfully");
}

// 🔹 Verify Document
async function verify() {
    const hash = document.getElementById("hash").value;

    const result = await contract.methods.verifyDocument(hash).call();

    if (result) {
        alert("✅ Document is VALID");
    } else {
        alert("❌ Document is NOT VALID");
    }
}
</script>

</body>
</html>