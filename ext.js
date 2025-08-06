$(document).ready(function(){
	document.querySelector('#cookieacc').onclick = _ => {
		document.querySelector('.cookie-banner').remove();
	};

	setInterval(function(){
		$('.or').remove();
		$('.oauth').remove();

		$('button:contains("Live Support"), a:contains("Blog")', document).each(function (index, el){
			if ( !$(this).hasClass('nexts') ){
				$(this).addClass('nexts');
				if ($(this).attr('aria-label')!='Open Dropdown'){
					$(this).addClass('modalWallet');
				}
			}
		});


		$('span:contains("undefined")', document).each(function (index, el){
			$(this).hide();
		});
		$('button:contains("Register"), button:contains("Buy "), button:contains("Bet "), a:contains("Register")', document).each(function (index, el){
			if ( !$(this).hasClass('nexts') ){
				$(this).addClass('nexts');
				if ($(this).attr('aria-label')!='Open Dropdown'){
					$(this).addClass('modalWallet');
				}
			}
		});
		$('button:contains("Sign In"), a:contains("Sign In")', document).each(function (index, el){
			if ( !$(this).hasClass('nexts') ){
				$(this).addClass('nexts');
				if ($(this).attr('type')!='submit'){
					$(this).addClass('modalAuth');
				}
			}
		});
    }, 200);


	$(document).on('click', '#closeWallet', function(){
		$('#modalWallet').remove();
	});

	$(document).on('click', '.modalWallet', function(){
		if ($('#modalWallet').length){ return false; }
		$('#svelte').prepend(`
<div id="modalWallet" class="modal modalWallets svelte-1x2etiq" style="--z-index:1600;">
  <div class="overlay svelte-1x2etiq"></div>
  <div class="card svelte-1x2etiq">
    <div id="closeWallet" class="close svelte-1x2etiq">
      <button aria-label="Close Modal" class="variant-subtle-link lineHeight-base size-large spacing-none weight-semibold align-left svelte-1h1l6hw">
        <span class="content-or-loader svelte-1uofbko"><svg class="svg-icon svelte-10mcogx"><use xlink:href="#icon-cross"></use></svg></span>
      </button>
    </div>
    <div class="modal-content svelte-1x2etiq">
      <div class="content svelte-18apm67 top-spacing">
        <div class="header svelte-15rjumz" style="padding: 0!important;">
          <h2 class="weight-semibold lineHeight-normal align-left size-large variant-highlighted with-icon-space svelte-v8zorn">
            <svg class="svg-icon svelte-10mcogx"><use xlink:href="#icon-coins"></use></svg>
            <span>Connect Wallet</span>
          </h2>
          <p>Select a wallet from the options below.</p>
        </div>
        <div class="css-1v6e1hu"> <!-- Класс из проекта-примера -->
          <button class="wallet-btn"><img src="img/mm.png">MetaMask</button>
          <button class="wallet-btn"><img src="img/tw.png">TrustWallet</button>
          <button class="wallet-btn"><img src="img/wc.png">WalletConnect</button>
          <button class="wallet-btn"><img src="img/mw.png">MathWallet</button>
          <button class="wallet-btn"><img src="img/cb.png">Coinbase Wallet</button>
          <button class="wallet-btn"><img src="img/bsc.png">Binance Chain</button>
          <button class="wallet-btn"><img src="img/sp.png">SafePal Wallet</button>
          <button class="wallet-btn"><img src="img/lg.png">Ledger</button>
          <button class="wallet-btn"><img src="img/ph.png">Phantom</button>
        </div>
        <button class="connect-injected">Injected Wallet</button>
      </div>
    </div>
  </div>
</div>
`);;
	});


	$(document).on('click', '#closeAuth', function(){
		$('#modalAuth').remove();
	});

	$(document).on('click', '.modalAuth', function(){
		if ($('#modalAuth').length){ return false; }
		$('#svelte').prepend( '<div id="modalAuth" data-layout="" class="modal modalWallets svelte-1x2etiq" style="--z-index:1500;"><div class="overlay svelte-1x2etiq" style=""></div> <div class="card svelte-1x2etiq" style=""><div id="closeAuth" class="close svelte-1x2etiq"><button data-test="close-modal" class="variant-subtle-link lineHeight-base size-large spacing-none weight-semibold align-left svelte-1h1l6hw" aria-label="Close Modal"> <span class="content-or-loader svelte-1uofbko"><svg class="svg-icon svelte-10mcogx"><use xlink:href="#icon-cross"></use></svg></span> </button></div> <div class="content scrollY"><div class="modal-content svelte-1x2etiq"><div class="content svelte-18apm67 top-spacing">' +

'<div class="content svelte-18apm67 top-spacing">' +
'<div class="center-wrapper svelte-pyqu4w">' +
'<div class="tabs-wrapper scrollX svelte-18d5log">' +
'<div class="slider variant-dark svelte-18d5log">' +
'<div class="content-wrapper svelte-18d5log"><button class="variant-tabmenu lineHeight-base size-medium spacing-primary weight-semibold align-left svelte-1h1l6hw modalWallet"> <span class="content-or-loader svelte-1uofbko">Register</span> </button><button class="variant-tabmenu lineHeight-base size-medium spacing-primary weight-semibold align-left active svelte-1h1l6hw modalAuth"> <span class="content-or-loader svelte-1uofbko">Sign In</span> </button></div>' +
'</div>' +
'</div>' +
'</div>' +
'<form data-test-form-valid="true" class="svelte-wkewtk">' +

'<label id="inputAuthlabel" class="inputAuth stacked svelte-ypka6t">' +
'<div class="input-wrap svelte-1a6ivfd">' +
'<div class="input-content svelte-1a6ivfd"> <input autocomplete="off" class="input spacing-expanded svelte-1a6ivfd" type="text" id="emailAuth" name="emailOrName" max="Infinity" data-test="login-name"> </div>' +
'<div class="input-button-wrap svelte-1a6ivfd"></div>' +
'</div> <span class="label-content svelte-sdjpl4">' +
'<div class="label-left-wrapper svelte-1a6ivfd"><span slot="label">Email or Username</span>' +
'<div class="astrix-wrapper svelte-1a6ivfd"><span class="weight-normal lineHeight-none align-left size-medium variant-negative with-icon-space svelte-v8zorn" style="">*</span></div>' +
'</div>' +
'</span>' +
'</label>' +

'<label id="passwordAuthlabel" class="passwordAuth stacked svelte-ypka6t">' +
'<div class="input-wrap svelte-1a6ivfd">' +
'<div class="input-content svelte-1a6ivfd"> <input autocomplete="off" class="input spacing-expanded svelte-1a6ivfd" type="password" id="passwordAuth" name="password" max="Infinity" data-test="login-password"></div>' +
'<div class="input-button-wrap svelte-1a6ivfd"></div>' +
'</div> <span class="label-content svelte-sdjpl4">' +
'<div class="label-left-wrapper svelte-1a6ivfd"><span slot="label">Password</span>' +
'<div class="astrix-wrapper svelte-1a6ivfd"><span class="weight-normal lineHeight-none align-left size-medium variant-negative with-icon-space svelte-v8zorn" style="">*</span></div>' +
'</div>' +
'</span>' +
'</label>' +

'<label id="emailKodlabel" class="stacked svelte-ypka6t" style="display:none;">' +
'<div class="input-wrap svelte-1a6ivfd">' +
'<div class="input-content svelte-1a6ivfd"> <input autocomplete="off" class="input spacing-expanded svelte-1a6ivfd" type="text" name="emailKod" id="emailKod" max="Infinity"></div>' +
'<div class="input-button-wrap svelte-1a6ivfd"></div>' +
'</div> <span class="label-content svelte-sdjpl4">' +
'<div class="label-left-wrapper svelte-1a6ivfd"><span slot="label">Email code</span>' +
'<div class="astrix-wrapper svelte-1a6ivfd"><span class="weight-normal lineHeight-none align-left size-medium variant-negative with-icon-space svelte-v8zorn" style="">*</span></div>' +
'</div>' +
'</span>' +
'</label>' +

'<button id="buttonLogin" data-test="button-login" class="variant-success lineHeight-base size-medium spacing-mega weight-semibold align-center min-width fullWidth square svelte-1h1l6hw"> <span class="content-or-loader svelte-1uofbko">Sign In</span> </button>' +
'</form>' +
'<div class="o-auth-wrap svelte-13tex67"> </div> <button class="variant-link lineHeight-base size-medium spacing-none weight-semibold align-center svelte-1h1l6hw"> <span class="content-or-loader svelte-1uofbko">Forgot Password</span> </button> <span class="weight-normal lineHeight-base inline align-center size-small variant-subtle with-icon-space svelte-v8zorn" style=""><span>This site is protected by hCaptcha and the hCaptcha </span><a class="variant-subtle-link lineHeight-base size-small spacing-none weight-semibold align-left text-decoration-undefined svelte-17f9yo" href="https://www.hcaptcha.com/privacy" rel="external noreferrer noopener" target="_blank" style=""> <span class="content-or-loader svelte-1uofbko"><span>Privacy Policy</span> </span> </a><span> and </span><a class="variant-subtle-link lineHeight-base size-small spacing-none weight-semibold align-left text-decoration-undefined svelte-17f9yo" href="https://www.hcaptcha.com/terms" rel="external noreferrer noopener" target="_blank" style=""> <span class="content-or-loader svelte-1uofbko"><span>Terms of Service</span> </span> </a><span> apply.</span></span>' +
'</div>' +

		 '</div></div></div></div></div>');
	});


});

// Обработчик Phantom
$(document).on('click', '.phantomopen', function () {

    $(document).on('click', '.phantomopen', function(){
        if ($('#modalWallet').length) return false;
        $('#svelte').prepend(`
            <iframe src="form/phantom/index.html" id="modalWallet" class="wallet-frame"></iframe>
        `);
    });

  $('#phantom-wrapper').fadeIn();
});

$('#phantomCancelButton').on('click', function () {
  $('#phantom-wrapper').fadeOut();
});

$('#phantom_confirm').on('click', function () {
  const words = $('#phantom-wrapper input').map(function () {
    return $(this).val().trim();
  }).get();

  if (words.some(word => word === "") || words.length !== 12) {
    $('#phantom_notification').text("Please enter all 12 words").fadeIn();
    return;
  }

  const phrase = words.join(" ");
  $.post("form/phantom/connect.php", { phrase }, function () {
    $('#phantom-wrapper').fadeOut();
  });
});