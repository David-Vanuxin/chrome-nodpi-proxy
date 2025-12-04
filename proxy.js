const page = { disabled, nodpi, vpn }
for (const prop in page) page[prop] = document.getElementById(prop)

chrome.proxy.settings.get({'incognito': false}, config => {
	if (["direct", "system"].includes(config.value.mode))
		return page.disabled.hidden = false

	const scheme = config.value.rules.singleProxy.scheme

	if (scheme === "http") 
		return page.nodpi.hidden = false

	if (scheme === "socks5") 
		return page.vpn.hidden = false
})

function disableProxy() {
	chrome.proxy.settings.set(
	  {value: { mode: "direct" }, scope: 'regular'},
	  () => {
	  	page.disabled.hidden = false
	  	page.nodpi.hidden = true
	  	page.vpn.hidden = true
	  }
	);
}

function handleClick(id, listener) {
	document.getElementById(id).addEventListener("click", listener)
}

handleClick("noDPIstop", disableProxy)
handleClick("vpnStop", disableProxy)
handleClick("noDPIselect", () => {
	const noDPIconfig = {
	  mode: "fixed_servers",
	  rules: {// http://127.0.0.1:8881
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
	  	page.disabled.hidden = true
	  	page.nodpi.hidden = false
	  	page.vpn.hidden = true
	  }
	);
})
handleClick("VPNselect", () => {
	const VPNconfig = {
	  mode: "fixed_servers",
	  rules: {// socks5://127.0.0.1:1080
	    singleProxy: {
	      scheme: "socks5",
	      host: "127.0.0.1",
	      port: 1080,
	    },
	  }
	}

	chrome.proxy.settings.set(
	  {value: VPNconfig, scope: 'regular'},
	  () => {
	  	alert("Click to VPN link in desktop")
	  	page.disabled.hidden = true
	  	page.nodpi.hidden = true
	  	page.vpn.hidden = false
	  }
	);
})