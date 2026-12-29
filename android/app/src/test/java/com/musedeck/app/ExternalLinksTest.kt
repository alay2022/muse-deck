package com.musedeck.app

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test
import java.net.URLEncoder

class ExternalLinksTest {
    @Test
    fun externalHttpsLinkIsOpened() {
        assertEquals(
            "https://github.com/moccalatte/muse-deck/releases",
            ExternalLinks.externalTarget(
                "https://github.com/moccalatte/muse-deck/releases"
            )
        )
    }

    @Test
    fun internalAndAuthLinksStayInApp() {
        for (raw in listOf(
            "https://muse.ai/chat/123",
            "https://www.muse.ai/",
            "https://accounts.google.com/signin",
            "https://www.facebook.com/login"
        )) {
            assertNull(raw, ExternalLinks.externalTarget(raw))
        }
    }

    @Test
    fun dangerousSchemesAreRefused() {
        for (raw in listOf(
            "file:///etc/passwd",
            "javascript:alert(1)",
            "intent://scan/#Intent;scheme=zxing;end"
        )) {
            assertNull(raw, ExternalLinks.externalTarget(raw))
        }
    }

    @Test
    fun schemeCaseAndTrailingDotHost() {
        assertEquals(
            "HTTPS://github.com/moccalatte/muse-deck",
            ExternalLinks.externalTarget(
                "HTTPS://github.com/moccalatte/muse-deck"
            )
        )
        // Titik akar FQDN: host internal yang sama, tetap di aplikasi.
        assertNull(ExternalLinks.externalTarget("https://muse.ai./chat"))
        assertTrue(ExternalLinks.isInAppHost("www.muse.ai."))
    }

    @Test
    fun signalRoundTrips() {
        val target =
            "https://github.com/moccalatte/muse-deck/releases/tag/v0.3.3?x=1&y=2"
        val path = ExternalLinks.SIGNAL_PREFIX +
            URLEncoder.encode(target, "UTF-8")
        assertTrue(ExternalLinks.isSignalPath(path))
        assertEquals(target, ExternalLinks.parseSignal(path))
    }

    @Test
    fun signalToInternalIsRefused() {
        val path = ExternalLinks.SIGNAL_PREFIX +
            URLEncoder.encode("https://muse.ai/chat", "UTF-8")
        assertNull(ExternalLinks.parseSignal(path))
    }

    @Test
    fun signalNeedsInAppSourceOrGesture() {
        // Dari halaman muse.ai/login: boleh (klik tautan keluar).
        assertTrue(ExternalLinks.shouldOpenSignal("muse.ai", false))
        assertTrue(
            ExternalLinks.shouldOpenSignal("accounts.google.com", false)
        )
        // Halaman luar tanpa ketukan tidak boleh melempar browser.
        assertFalse(ExternalLinks.shouldOpenSignal("evil.example", false))
        assertFalse(ExternalLinks.shouldOpenSignal(null, false))
        // Ketukan sungguhan di halaman luar tetap membuka tautan.
        assertTrue(ExternalLinks.shouldOpenSignal("evil.example", true))
    }

    @Test
    fun spaceBlobDocumentSubframeOnly() {
        // Dokumen Space Muse adalah iframe blob: di dalam
        // muse.ai; membatalkan navigasi subframe-nya membuat
        // Space gagal dimuat. Hanya subframe, hanya origin
        // dalam muse.ai/metaaiusercontent.
        assertTrue(
            ExternalLinks.allowInAppDocument(
                "blob:https://muse.ai/9f2c-space",
                isMainFrame = false, isPopup = false
            )
        )
        assertTrue(
            ExternalLinks.allowInAppDocument(
                "blob:https://www.muse.ai/9f2c",
                isMainFrame = false, isPopup = false
            )
        )
        assertTrue(
            ExternalLinks.allowInAppDocument(
                "blob:https://cf.metaaiusercontent.com/9f2c",
                isMainFrame = false, isPopup = false
            )
        )
        // Frame utama dan popup selalu ditolak.
        assertFalse(
            ExternalLinks.allowInAppDocument(
                "blob:https://muse.ai/9f2c",
                isMainFrame = true, isPopup = false
            )
        )
        assertFalse(
            ExternalLinks.allowInAppDocument(
                "blob:https://muse.ai/9f2c",
                isMainFrame = false, isPopup = true
            )
        )
        // Origin dalam asing / opak / bukan https ditolak.
        for (bad in listOf(
            "blob:https://evil.example/9f2c",
            "blob:https://muse.ai.evil.example/9f2c",
            "blob:null/9f2c",
            "blob:file:///etc/passwd",
            "blob:http://muse.ai/9f2c",
            "blob:",
            "javascript:alert(1)",
            "file:///etc/passwd",
            "intent://scan/#Intent;scheme=zxing;end",
            "https://muse.ai/chat"
        )) {
            assertFalse(
                bad,
                ExternalLinks.allowInAppDocument(
                    bad, isMainFrame = false, isPopup = false
                )
            )
        }
        // about: hanya blank/srcdoc, hanya subframe.
        assertTrue(
            ExternalLinks.allowInAppDocument(
                "about:blank", isMainFrame = false, isPopup = false
            )
        )
        assertTrue(
            ExternalLinks.allowInAppDocument(
                "about:srcdoc", isMainFrame = false, isPopup = false
            )
        )
        assertFalse(
            ExternalLinks.allowInAppDocument(
                "about:blank", isMainFrame = true, isPopup = false
            )
        )
        assertFalse(
            ExternalLinks.allowInAppDocument(
                "about:config", isMainFrame = false, isPopup = false
            )
        )
        // data: hanya subframe.
        assertTrue(
            ExternalLinks.allowInAppDocument(
                "data:text/html,hi",
                isMainFrame = false, isPopup = false
            )
        )
        assertFalse(
            ExternalLinks.allowInAppDocument(
                "data:text/html,hi",
                isMainFrame = true, isPopup = false
            )
        )
        assertFalse(
            ExternalLinks.allowInAppDocument(
                "data:text/html,hi",
                isMainFrame = false, isPopup = true
            )
        )
        // Domain Space terbit tetap di dalam aplikasi.
        assertTrue(
            ExternalLinks.isInAppHost("cf.metaaiusercontent.com")
        )
        assertNull(
            ExternalLinks.externalTarget(
                "https://cf.metaaiusercontent.com/space"
            )
        )
    }
}
