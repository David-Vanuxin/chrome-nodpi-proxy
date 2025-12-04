const enabled = document.getElementById("enabled")
const disabled = document.getElementById("disabled")

function showOn() {
	disabled.hidden = false
	enabled.hidden = true
}
function showOff() {
	disabled.hidden = true
	enabled.hidden = false
}

chrome.proxy.settings.get({'incognito': false}, config => {
	if (["direct", "system"].includes(config.value.mode))
		return showOn()

	const scheme = config.value.rules.singleProxy.scheme

	if (scheme === "http") 
		return showOff()
})

function handleClick(id, listener) {
	document.getElementById(id).addEventListener("click", listener)
}

handleClick("noDPIstop", () => {
	chrome.proxy.settings.set(
	  {value: { mode: "direct" }, scope: 'regular'},
	  showOn,
	);
})

handleClick("noDPIselect", () => {
	const noDPIconfig = {
	  mode: "fixed_servers",
	  rules: {
	    singleProxy: {
	      scheme: "http",
	      host: "127.0.0.1",
	      port: 8881,
	    },
	  }
	}

	chrome.proxy.settings.set(
	  {value: noDPIconfig, scope: 'regular'},
	  () => {
	  	alert("Click to NoDPI link in desktop")
	  	showOff()
	  }
	);
})